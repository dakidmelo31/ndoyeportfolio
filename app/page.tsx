import Hero from '@/components/sections/Hero'
import TechMarquee from '@/components/sections/TechMarquee'
import AboutSnapshot from '@/components/sections/AboutSnapshot'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import AvailabilityBanner from '@/components/sections/AvailabilityBanner'

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <AboutSnapshot />
      <FeaturedProjects />
      <AvailabilityBanner />
    </>
  )
}