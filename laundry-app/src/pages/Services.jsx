import { useEffect } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import AccentDivider from '../components/common/AccentDivider'
import ServiceGrid from '../components/Services/ServiceGrid'
import NewsletterSection from '../components/Blog/NewsletterSection'
import BookingModal from '../components/BookingModal'

const Services = () => {
  const { setDividerForSection, isModalOpen, openBookingModal } = useAppContext()
  const sectionId = 'services'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
  }, [setDividerForSection])

  return (
    <div>
      <HeroSection
        title="All-In-One Laundry Services"
        highlight="Quality & Convenience"
        subtitle="From wash & fold to dry cleaning and upholstery care — pick a plan that fits your schedule and budget."
        primaryCta="Schedule Pickup"
        secondaryCta="Browse Services"
        imageUrl="https://images.unsplash.com/photo-1560184897-e26b2d4a1737?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />
      
      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          <h1 className="text-4xl font-bold text-center mb-4">Our Services</h1>
          <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto mb-12">
            We offer a wide range of professional laundry and cleaning services tailored to your needs.
          </p>

          <ServiceGrid />

          {/* Service Benefits Section */}
          <div className="mt-20 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">
              Why Choose Our Services?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl text-blue-600 mb-4">
                  <i className="fas fa-award"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">Expert Care</h3>
                <p className="text-gray-600">Our trained professionals treat every garment with utmost care and expertise.</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl text-cyan-600 mb-4">
                  <i className="fas fa-leaf"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">Eco-Friendly</h3>
                <p className="text-gray-600">We use biodegradable, environment-friendly products that are safe for nature.</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl text-green-600 mb-4">
                  <i className="fas fa-shipping-fast"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">Fast Delivery</h3>
                <p className="text-gray-600">Quick turnaround times with same-day and express service options available.</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl text-purple-600 mb-4">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">Secure & Insured</h3>
                <p className="text-gray-600">All garments are fully insured and handled with complete security measures.</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl text-orange-600 mb-4">
                  <i className="fas fa-headset"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">24/7 Support</h3>
                <p className="text-gray-600">Round-the-clock customer support to address all your concerns and queries.</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl text-pink-600 mb-4">
                  <i className="fas fa-star"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">Premium Quality</h3>
                <p className="text-gray-600">Guaranteed premium quality service with 100% satisfaction or your money back.</p>
              </div>
            </div>

            <div className="text-center mt-12">
              <button
                onClick={openBookingModal}
                className={BUTTON_STYLES.primary}
              >
                Get Started Today
              </button>
            </div>
          </div>
        </div>
      </div>

      <NewsletterSection />
      <Footer />
      <FloatingButtons />

      {isModalOpen && <BookingModal />}
    </div>
  )
}

export default Services