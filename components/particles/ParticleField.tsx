'use client'

import { useEffect, useRef } from 'react'
import { mountParticleField, type ParticleFieldHandle } from '@/lib/particle-field'

/** Past this fraction of one viewport height, the field scatters back into
 * loose dust; short of it, the word is gathered. */
const SCATTER_AT = 0.6

interface ParticleFieldProps {
  mainText: string
  subText: string
  subScale?: number
}

/** The page's backdrop: a canvas fixed behind everything, gathering into a
 * word at rest and scattering into dust once the reader scrolls past the
 * hero. */
export function ParticleField({ mainText, subText, subScale = 0.6 }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fieldRef = useRef<ParticleFieldHandle | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const field = mountParticleField(canvas, { mainText, subText, subScale })
    fieldRef.current = field

    return () => {
      fieldRef.current = null
      field.destroy()
    }
  }, [mainText, subText, subScale])

  useEffect(() => {
    let raf = 0

    const apply = () => {
      raf = 0
      const field = fieldRef.current
      if (!field) return
      const away = window.scrollY > window.innerHeight * SCATTER_AT
      if (away && field.isGathered()) field.scatter()
      else if (!away && !field.isGathered()) field.gather()
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(apply)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  )
}
