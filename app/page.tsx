import { ParticleField } from '@/components/particles/ParticleField'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { HANDLE } from '@/lib/profile-data'

export default function Page() {
  return (
    <>
      <ParticleField mainText={HANDLE.replace(/\d+$/, '')} subText="BAE JAEHYEON" subScale={0.6} />
      <main className="flex w-full flex-col items-stretch">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </>
  )
}
