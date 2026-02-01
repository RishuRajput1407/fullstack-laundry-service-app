import { useAppContext } from '../context/AppContext'
import HeroSection from '../components/sections/HeroSection'
import BookingModal from '../components/BookingModal'
import FloatingButtons from '../components/FloatingButtons'
import Footer from '../components/Footer'

// Import About components directly
import AboutHeroSection from '../components/About/AboutHeroSection'
import MissionVisionSection from '../components/About/MissionVisionSection'
import TeamSection from '../components/About/TeamSection'
import StatsSection from '../components/sections/StatsSection'

const About = () => {
  const { isModalOpen } = useAppContext()

  return (
    <div className="bg-gray-50 text-gray-900">
      <HeroSection
        title="About Our Laundry Service"
        highlight="Quality You Can Trust"
        subtitle="Committed to sustainable cleaning practices and outstanding customer service since day one."
        primaryCta="Schedule Pickup"
        secondaryCta="Our Story"
        imageUrl="https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />
      <AboutHeroSection />
      <MissionVisionSection />
      <TeamSection />
      <Footer />
      <FloatingButtons />

      {/* Modal */}
      {isModalOpen && <BookingModal />}
    </div>
  )
}

export default About;
