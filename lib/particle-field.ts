export interface ParticleFieldHandle {
  gather(): void
  scatter(): void
  isGathered(): boolean
  destroy(): void
}

export interface ParticleFieldOptions {
  mainText: string
  subText: string
  subScale: number
  /** Called once the field has painted its first frame. */
  onReady?: () => void
  /** Delay before the initial gather, in ms. */
  openDelay?: number
}

interface Particle {
  x: number
  y: number
  targetX: number
  targetY: number
  homeX: number
  homeY: number
  depth: number
  delay: number
  duration: number
  wanderAmp: number
  wanderFreq: number
  wanderPhase: number
}

interface Star {
  x: number
  y: number
  size: number
  twinkleSpeed: number
  twinklePhase: number
  baseAlpha: number
}

const PARTICLE_GAP = 6
const TRAIL_FADE = 0.16
const TRANSITION_S = 1.15

/** Cyan -> light purple depth ramp, near (0) to far (1). Alpha stays high
 * across the whole range so far grains stay clearly visible instead of
 * fading into the dark background. */
const DEPTH_STOPS: { rgb: [number, number, number]; a: number }[] = [
  { rgb: [148, 244, 255], a: 0.98 },
  { rgb: [150, 220, 255], a: 0.92 },
  { rgb: [190, 190, 255], a: 0.85 },
  { rgb: [216, 180, 255], a: 0.78 },
]
const DEPTH_BUCKETS = 24

function buildDepthStyles(): { style: string; size: number }[] {
  const styles: { style: string; size: number }[] = []
  for (let b = 0; b < DEPTH_BUCKETS; b++) {
    const t = b / (DEPTH_BUCKETS - 1)
    const segment = t * (DEPTH_STOPS.length - 1)
    const i = Math.min(Math.floor(segment), DEPTH_STOPS.length - 2)
    const localT = segment - i
    const a = DEPTH_STOPS[i]
    const c = DEPTH_STOPS[i + 1]
    const r = a.rgb[0] + (c.rgb[0] - a.rgb[0]) * localT
    const g = a.rgb[1] + (c.rgb[1] - a.rgb[1]) * localT
    const bl = a.rgb[2] + (c.rgb[2] - a.rgb[2]) * localT
    const alpha = a.a + (c.a - a.a) * localT
    styles.push({
      style: `rgba(${r | 0}, ${g | 0}, ${bl | 0}, ${alpha.toFixed(3)})`,
      size: 1.6 - t * 0.9,
    })
  }
  return styles
}

const DEPTH_STYLES = buildDepthStyles()

const EASE_K = 8.5
const EASE_N = 1 / (1 - Math.pow(2, -EASE_K))
function easeOut(t: number): number {
  if (t <= 0) return 0
  if (t >= 1) return 1
  return (1 - Math.pow(2, -EASE_K * t)) * EASE_N
}

function sampleTextPoints(
  mainText: string,
  subText: string,
  subScale: number,
  width: number,
  height: number,
): { x: number; y: number }[] {
  const offscreen = document.createElement('canvas')
  offscreen.width = width
  offscreen.height = height
  const ctx = offscreen.getContext('2d')
  if (!ctx) return []

  const fontFamily = 'ui-monospace, "SF Mono", Menlo, monospace'
  const mainSize = Math.min(width / (mainText.length * 0.62), height * 0.3) * 0.6
  const subSize = mainSize * subScale
  const lineGap = mainSize * 0.14
  const blockHeight = mainSize + lineGap + subSize
  const mainY = height / 2 - blockHeight / 2 + mainSize / 2
  const subY = mainY + mainSize / 2 + lineGap + subSize / 2

  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  ctx.font = `700 ${mainSize}px ${fontFamily}`
  ctx.fillText(mainText, width / 2, mainY)

  if (subText) {
    ctx.font = `700 ${subSize}px ${fontFamily}`
    ctx.fillText(subText, width / 2, subY)
  }

  const { data } = ctx.getImageData(0, 0, width, height)
  const points: { x: number; y: number }[] = []

  for (let y = 0; y < height; y += PARTICLE_GAP) {
    for (let x = 0; x < width; x += PARTICLE_GAP) {
      const alpha = data[(y * width + x) * 4 + 3]
      if (alpha > 128) points.push({ x, y })
    }
  }

  return points
}

function createStars(width: number, height: number): Star[] {
  const count = Math.max(120, Math.min(320, Math.round((width * height) / 6500)))
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 0.6 + Math.random() * 1.1,
    twinkleSpeed: 0.0006 + Math.random() * 0.0014,
    twinklePhase: Math.random() * Math.PI * 2,
    baseAlpha: 0.15 + Math.random() * 0.35,
  }))
}

export function mountParticleField(
  canvas: HTMLCanvasElement,
  { mainText, subText, subScale, onReady, openDelay = 400 }: ParticleFieldOptions,
): ParticleFieldHandle {
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) throw new Error('particleField: no 2d context')
  // Re-bound with a non-nullable type: closures below read this across
  // function boundaries the narrowing above does not survive.
  const ctx: CanvasRenderingContext2D = context

  let destroyed = false
  let rafId = 0
  let width = 0
  let height = 0
  let dpr = 1
  let stars: Star[] = []
  let particles: Particle[] = []
  let bucketOf = new Uint8Array(0)
  let order = new Int32Array(0)
  let counts = new Int32Array(DEPTH_BUCKETS + 1)
  let fresh = true

  // 0 = scattered (home), 1 = gathered (word). Assembled the same way the
  // intro's convergence was: eased, per-particle delay/duration.
  let mode = 0
  let modeFrom = 0
  let modeAt = 0
  let clock = 0
  let last = 0
  let announced = false

  function resize() {
    const cw = canvas.clientWidth || window.innerWidth
    const ch = canvas.clientHeight || window.innerHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = cw
    height = ch
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.imageSmoothingEnabled = false
    fresh = true

    stars = createStars(width, height)
    const targets = sampleTextPoints(mainText, subText, subScale, width, height)
    const maxRadius = Math.max(width, height)

    particles = targets.map((target) => {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const depth = Math.random()
      const radius = maxRadius * (0.4 + depth * 0.9)

      return {
        homeX: width / 2 + Math.sin(phi) * Math.cos(theta) * radius,
        homeY: height / 2 + Math.sin(phi) * Math.sin(theta) * radius * 0.6,
        x: 0,
        y: 0,
        targetX: target.x,
        targetY: target.y,
        depth,
        delay: depth * 0.28 + Math.random() * 0.12,
        duration: 0.62 + Math.random() * 0.3 - depth * 0.12,
        wanderAmp: 3 + Math.random() * 5,
        wanderFreq: 0.4 + Math.random() * 0.5,
        wanderPhase: Math.random() * Math.PI * 2,
      }
    })

    bucketOf = new Uint8Array(particles.length)
    order = new Int32Array(particles.length)
    counts = new Int32Array(DEPTH_BUCKETS + 1)
  }

  resize()

  let resizeTimer = 0
  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(resize, 150)
  }
  window.addEventListener('resize', onResize)

  // A hidden tab gets no rAF callbacks at all — Chrome simply stops
  // delivering them rather than throttling. `last` has to be cleared on
  // return so the first dt after a long absence is not "however many
  // seconds the tab was away", which the clamp below softens but only
  // after it has already happened.
  const onVisibility = () => {
    if (!document.hidden) last = 0
  }
  document.addEventListener('visibilitychange', onVisibility)

  function frame(now: number) {
    if (destroyed) return
    if (!last) last = now
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    clock += dt

    if (fresh) {
      ctx.fillStyle = '#1e1f22'
      ctx.fillRect(0, 0, width, height)
      fresh = false
    } else {
      ctx.fillStyle = `rgba(30, 31, 34, ${TRAIL_FADE})`
      ctx.fillRect(0, 0, width, height)
    }

    for (const star of stars) {
      const twinkle = 0.5 + 0.5 * Math.sin(star.twinklePhase + clock * 1000 * star.twinkleSpeed)
      const a = star.baseAlpha * (0.4 + 0.6 * twinkle)
      ctx.fillStyle = `rgba(223, 225, 229, ${a.toFixed(3)})`
      ctx.fillRect(star.x | 0, star.y | 0, star.size, star.size)
    }

    // Blend factor between the mode this particle field was in and the one
    // it is headed for — a single eased transition covers both directions.
    const transitionT = easeOut(Math.min((clock - modeAt) / TRANSITION_S, 1))
    const blend = modeFrom + (mode - modeFrom) * transitionT

    counts.fill(0)
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      const raw = (clock - p.delay) / p.duration
      const localT = easeOut(Math.min(Math.max(raw, 0), 1)) * blend
      const wander = p.wanderAmp * (1 - localT)
      const driftX = Math.sin(clock * p.wanderFreq + p.wanderPhase) * wander
      const driftY = Math.cos(clock * p.wanderFreq * 1.3 + p.wanderPhase) * wander
      p.x = p.homeX + (p.targetX - p.homeX) * localT + driftX
      p.y = p.homeY + (p.targetY - p.homeY) * localT + driftY

      const bucket = Math.min(DEPTH_BUCKETS - 1, Math.max(0, (p.depth * DEPTH_BUCKETS) | 0))
      bucketOf[i] = bucket
      counts[bucket]++
    }

    let run = 0
    for (let b = 0; b < DEPTH_BUCKETS; b++) {
      const c = counts[b]
      counts[b] = run
      run += c
    }
    for (let i = 0; i < particles.length; i++) {
      order[counts[bucketOf[i]]++] = i
    }

    let currentBucket = -1
    for (let k = 0; k < particles.length; k++) {
      const idx = order[k]
      const bucket = bucketOf[idx]
      if (bucket !== currentBucket) {
        currentBucket = bucket
        ctx.fillStyle = DEPTH_STYLES[bucket].style
      }
      const p = particles[idx]
      const size = DEPTH_STYLES[bucket].size * dpr
      ctx.fillRect(p.x | 0, p.y | 0, size, size)
    }

    if (!announced) {
      announced = true
      onReady?.()
    }

    rafId = requestAnimationFrame(frame)
  }

  function setMode(next: 0 | 1) {
    if (next === mode) return
    // Snapshot the live blend so an interrupted transition continues from
    // where it actually is, rather than jumping.
    const transitionT = easeOut(Math.min((clock - modeAt) / TRANSITION_S, 1))
    modeFrom = modeFrom + (mode - modeFrom) * transitionT
    mode = next
    modeAt = clock
  }

  const openTimer = window.setTimeout(() => setMode(1), openDelay)
  rafId = requestAnimationFrame(frame)

  return {
    gather: () => setMode(1),
    scatter: () => setMode(0),
    isGathered: () => mode === 1,
    destroy() {
      destroyed = true
      cancelAnimationFrame(rafId)
      window.clearTimeout(resizeTimer)
      window.clearTimeout(openTimer)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    },
  }
}
