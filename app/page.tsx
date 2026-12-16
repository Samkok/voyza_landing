import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import DayLine from '@/components/home/DayLine'
import Download from '@/components/home/Download'
import FourLines from '@/components/home/FourLines'
import GalleryPan from '@/components/home/GalleryPan'
import HeroSection from '@/components/home/HeroSection'
import OnTheDay from '@/components/home/OnTheDay'
import PlanTogether from '@/components/home/PlanTogether'
import Plans from '@/components/home/Plans'
import RevealObserver from '@/components/home/RevealObserver'
import SiteNav from '@/components/home/SiteNav'
import Steps from '@/components/home/Steps'

// The home page follows the app's "Lines" look and its 2.0 store set: the
// page is Day 1 of a Lisbon trip, one red line from the first stop to the
// stay, and every section is a stop on it.
export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="day lines-grid font-body text-ink">
        <HeroSection />
        <Steps />
        <GalleryPan />
        <FourLines />
        <OnTheDay />
        <PlanTogether />
        <Plans />
        <FAQ />
        <Download />
        <DayLine />
      </main>
      <Footer />
      <RevealObserver />
    </>
  )
}
