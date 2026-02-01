import { useEffect } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import AccentDivider from '../components/common/AccentDivider'

const CarpetCleaning = () => {
  const { setDividerForSection, isModalOpen, openBookingModal } = useAppContext()
  const sectionId = 'carpet-cleaning'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
    window.scrollTo(0, 0)
  }, [setDividerForSection])

  return (
    <div>
      <HeroSection
        title="Carpet & Rug Cleaning"
        highlight="Deep Clean, Fast Dry"
        subtitle="Specialized cleaning for carpets and rugs — remove stains and allergens with low-dry methods."
        primaryCta="Schedule Pickup"
        secondaryCta="Get a Quote"
        imageUrl="https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />

      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          
          <h1 className="text-5xl font-bold text-blue-900 text-center mb-6">Professional Carpet Cleaning</h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto mb-12">
            Deep clean your carpets with our advanced cleaning technology. Remove dust, dirt, and allergens completely.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1350&q=80"
                alt="Carpet Cleaning"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What We Offer</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Deep Cleaning</h3>
                    <p className="text-gray-600">Advanced hot water extraction removes dirt deep within carpet fibers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Stain Removal</h3>
                    <p className="text-gray-600">Professional treatment for all types of stains including pet and food stains.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Allergen Removal</h3>
                    <p className="text-gray-600">Eliminate dust mites, pet dander, and allergens for a healthier home.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Drying</h3>
                    <p className="text-gray-600">High-power drying ensures your carpet is ready to use quickly.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={openBookingModal}
                className={BUTTON_STYLES.primary}
              >
                Book Carpet Cleaning
              </button>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Pricing by Size</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Small (100 sq ft)</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹999</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Deep Clean</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Deodorizing</li>
                  <li>✓ Fast Drying</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Book Now</button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 shadow-2xl text-center transform scale-105">
                <span className="text-white text-sm font-bold bg-cyan-500 px-4 py-1 rounded-full">POPULAR</span>
                <h3 className="text-2xl font-bold text-white mb-4 mt-2">Medium (300 sq ft)</h3>
                <p className="text-4xl font-bold text-white mb-6">₹1,999</p>
                <ul className="space-y-3 mb-8 text-white">
                  <li>✓ Deep Clean</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Deodorizing</li>
                  <li>✓ Fast Drying</li>
                </ul>
                <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-100 transition w-full">Book Now</button>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Large (500+ sq ft)</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">Custom</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Deep Clean</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Deodorizing</li>
                  <li>✓ Fast Drying</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Get Quote</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <FloatingButtons />
      {isModalOpen && <BookingModal />}
    </div>
  )
}

export default CarpetCleaning
