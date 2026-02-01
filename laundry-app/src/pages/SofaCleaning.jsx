import { useEffect } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import AccentDivider from '../components/common/AccentDivider'

const SofaCleaning = () => {
  const { setDividerForSection, isModalOpen, openBookingModal } = useAppContext()
  const sectionId = 'sofa-cleaning'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
    window.scrollTo(0, 0)
  }, [setDividerForSection])

  return (
    <div>
      <HeroSection
        title="Sofa & Upholstery Cleaning"
        highlight="Refresh Your Living Room"
        subtitle="Deep-cleaning for sofas and upholstery — safe for fabrics and fast drying."
        primaryCta="Schedule Pickup"
        secondaryCta="See Packages"
        imageUrl="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />

      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          
          <h1 className="text-5xl font-bold text-blue-900 text-center mb-6">Professional Sofa & Upholstery Cleaning</h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto mb-12">
            Deep clean your sofas and upholstered furniture with our advanced cleaning technology.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1350&q=80"
                alt="Sofa Cleaning"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What We Offer</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Deep Fabric Cleaning</h3>
                    <p className="text-gray-600">Advanced hot water extraction for deep cleaning of all fabric types.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Stain & Odor Removal</h3>
                    <p className="text-gray-600">Professional treatment for stubborn stains and odors from pets and spills.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Allergen Elimination</h3>
                    <p className="text-gray-600">Remove dust mites, pet dander, and allergens for a healthier home.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Fabric Protection</h3>
                    <p className="text-gray-600">Apply protective coating to prevent future stains and damage.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={openBookingModal}
                className={BUTTON_STYLES.primary}
              >
                Book Sofa Cleaning
              </button>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Sofa Cleaning Pricing</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">2-Seater Sofa</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹1,499</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Deep Clean</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Deodorizing</li>
                  <li>✓ 1 Day Service</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Select</button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 shadow-2xl text-center transform scale-105">
                <span className="text-white text-sm font-bold bg-cyan-500 px-4 py-1 rounded-full">POPULAR</span>
                <h3 className="text-2xl font-bold text-white mb-4 mt-2">3-Seater Sofa</h3>
                <p className="text-4xl font-bold text-white mb-6">₹2,299</p>
                <ul className="space-y-3 mb-8 text-white">
                  <li>✓ Deep Clean</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Deodorizing</li>
                  <li>✓ Protection Coating</li>
                </ul>
                <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-100 transition w-full">Select</button>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">L-Shape / Large</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹3,499</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Deep Clean</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Deodorizing</li>
                  <li>✓ Protection Coating</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Select</button>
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

export default SofaCleaning
