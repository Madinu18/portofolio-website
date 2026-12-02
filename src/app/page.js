// import Image from 'next/image'
import HeroSection from '@/component/HeroSection'
import JourneySection from '@/component/JourneySection'
import Navbar from '@/component/Navbar'
import PublicationsSection from '@/component/PublicationsSection'
import SkillsSection from '@/component/SkillsSection'
import ProjectsSection from '@/component/ProjectsSection'
import Footer from '@/component/Footer'
import { readProjects } from '@/lib/projects-store'
import { readSite } from '@/lib/site-store'

// Content is revalidated immediately by the admin API. The interval is only a
// safety net for content files that are edited outside the admin panel.
export const revalidate = 60

export default async function Home() {
  const [projects, site] = await Promise.all([readProjects(), readSite()])

  return (
    <main className='flex min-h-screen flex-col bg-[var(--bg)]'>
      <Navbar site={site} />
      <div className='container flex flex-col mt-24 mx-auto px-6 py-5 md:px-12'>
        <HeroSection site={site} />
        <JourneySection />
        <PublicationsSection />
        <SkillsSection />
        <ProjectsSection projects={projects} />
      </div>
      <Footer />
    </main>
  )
}
