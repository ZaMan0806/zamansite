export interface Team {
  name: string
  role: string
  period: string
  description: string
}

export interface Project {
  name: string
  description: string
  stack: string[]
  link?: string
  /** Banner image shown on the project card, e.g. '/projects/datagsm.png'. */
  image: string
}

export interface SkillGroup {
  category: string
  description: string
  items: string[]
}

export interface SocialLink {
  label: string
  url: string
}

export const NAME = '배재현'
export const HANDLE = 'ZaMan0806'
export const TAGLINE = 'Server Engineer. Ships things, then rewrites them.'
export const STATUS = 'Available for work'

export const BIO = `안녕하세요, 발전을 위해 두려움에 도전하는 개발자입니다.

기존의 정해진 틀에만 갇혀 새로운 경험을 두려워한다면, 결국 ‘우물 안 개구리’가 되어 성장 속도가 현저히 줄어듭니다.

주로 백엔드 개발과 인프라 구축을 담당하고, 작은 도구부터 프로덕션 서비스까지 직접 설계하고 배포하는 것을 즐깁니다.`

export const TEAMS: Team[] = [
  {
    name: '더모먼트',
    role: '서버 엔지니어 (Backend, DevOps)',
    period: '2025.06 — 현재',
    description: '팀 내 프로젝트들의 서버 개발, 인프라 구축 역할을 맡고 실제 서비스까지 지속적으로 운영해왔습니다.',
  },
  {
    name: '광주소프트웨어마이스터고등학교',
    role: '고등학생',
    period: '2025.03 — 현재',
    description: '2025년 3월에 입학하여 2028년 1월에 졸업 예정입니다.',
  },
]

export const PROJECTS: Project[] = [
  {
    name: 'DataGSM',
    description: '광주소마고 OpenAPI 및 OAuth',
    stack: ['Spring Boot', 'Kotlin', 'Multi-Module'],
    link: 'https://github.com/ZaMan0806',
    image: '/projects/datagsm.png',
  },
  {
    name: 'HelloGSM',
    description: '광주소마고 입학 지원 서비스',
    stack: ['Spring Boot', 'Java', 'MySQL'],
    image: '/projects/hellogsm.png',
  },
  {
    name: 'EveryGSM',
    description: '광주소마고 교내 프로젝트 관리 서비스',
    stack: ['Spring Boot', 'Java', 'MySQL'],
    image: '/projects/everygsm.png',
  },
  {
    name: 'ReadyGSM',
    description: '광주소마고 학과체험 및 입학신청회 신청 서비스',
    stack: ['Next.js', 'TypeScript'],
    image: '/projects/readygsm.png',
  },
]

export const SKILLS: SkillGroup[] = [
  {
    category: 'BackEnd',
    description: '서비스의 핵심 로직과 API 서버를 설계하고 구현합니다.',
    items: ['Spring Boot', 'Java', 'Kotlin' ,'Node.js'],
  },
  {
    category: 'Database',
    description: '요구사항에 맞는 데이터베이스를 선택하고 스키마를 설계합니다.',
    items: ['MySQL', 'MariaDB', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    category: 'DevOps',
    description: '배포 파이프라인을 구축하고 서비스 인프라를 운영합니다.',
    items: ['Github Actions', 'Docker', 'AWS'],
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/ZaMan0806' },
]

export const EMAIL = 's25012@gsm.hs.kr'
