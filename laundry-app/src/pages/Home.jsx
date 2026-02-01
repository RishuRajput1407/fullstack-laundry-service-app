// src/pages/Home.jsx
import { useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import PageLoader from '../components/PageLoader'
import FloatingButtons from '../components/FloatingButtons'

// Import sections
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import ServicesSection from '../components/sections/ServicesSection'
import ProcessSection from '../components/sections/ProcessSection'
import AboutSection from '../components/sections/AboutSection'
import ContactSection from '../components/sections/ContactSection'
import ReadSection from '../components/sections/ReadSection'

const Home = () => {
  const { isModalOpen } = useAppContext()

  // Page loader effect
  useEffect(() => {
    const timer = setTimeout(() => {
      const pageLoader = document.getElementById('page-loader')
      if (pageLoader) {
        pageLoader.classList.add('hidden')
      }
    }, 1800)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Components */}
      <PageLoader />

      {/* <Header /> */}

      {/* Main content sections */}
      <main>
        <HeroSection
          title="Fast, Reliable Laundry at Your Doorstep"
          highlight="Delivered Fresh & Folded"
          subtitle="Schedule a pickup and get professional cleaning with eco-friendly detergents and same-day options."
          primaryCta="Schedule Pickup"
          secondaryCta="See Services"
          imageUrl="https://images.unsplash.com/photo-1581579183506-7c7ce8b1b9b4?auto=format&fit=crop&w=1400&q=80"
        />
        <StatsSection />
        <ReadSection />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer and floating elements */}
      <Footer />
      <FloatingButtons />

      {/* Modal */}
      {isModalOpen && <BookingModal />}
    </div>
  )
}
export default Home;