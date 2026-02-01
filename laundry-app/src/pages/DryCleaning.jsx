import { useEffect } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import AccentDivider from '../components/common/AccentDivider'

const DryCleaning = () => {
  const { setDividerForSection, isModalOpen, openBookingModal } = useAppContext()
  const sectionId = 'dry-cleaning'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
    window.scrollTo(0, 0)
  }, [setDividerForSection])

  return (
    <div>
      <HeroSection
        title="Deluxe Dry Cleaning"
        highlight="Perfect for Delicates"
        subtitle="Expert stain removal and gentle care for suits, dresses, and delicate fabrics."
        primaryCta="Schedule Pickup"
        secondaryCta="Learn More"
        imageUrl="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />

      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          
          <h1 className="text-5xl font-bold text-blue-900 text-center mb-6">Deluxe Dry Cleaning Service</h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto mb-12">
            Professional dry cleaning for your delicate garments, formal wear, and special fabrics. We handle every piece with care.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1350&q=80"
                alt="Dry Cleaning"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What We Offer</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Suits & Dresses</h3>
                    <p className="text-gray-600">Expert care for formal wear, business attire, and elegant dresses.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Silk & Wool Care</h3>
                    <p className="text-gray-600">Specialized handling for delicate fabrics like silk, wool, and cashmere.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Stain & Odor Removal</h3>
                    <p className="text-gray-600">Advanced treatment for tough stains and unpleasant odors.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Professional Pressing</h3>
                    <p className="text-gray-600">Expert pressing and finishing for a pristine look.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={openBookingModal}
                className={BUTTON_STYLES.primary}
              >
                Book This Service
              </button>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Service Pricing</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Single Item</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹99</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Professional Cleaning</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Expert Pressing</li>
                  <li>✓ 3-4 Days</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Select</button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 shadow-2xl text-center transform scale-105">
                <span className="text-white text-sm font-bold bg-cyan-500 px-4 py-1 rounded-full">POPULAR</span>
                <h3 className="text-2xl font-bold text-white mb-4 mt-2">5 Items</h3>
                <p className="text-4xl font-bold text-white mb-6">₹449</p>
                <ul className="space-y-3 mb-8 text-white">
                  <li>✓ Professional Cleaning</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Expert Pressing</li>
                  <li>✓ 3-4 Days</li>
                </ul>
                <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-100 transition w-full">Select</button>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Bulk Order</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">Custom</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Professional Cleaning</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ Expert Pressing</li>
                  <li>✓ 3-4 Days</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Contact Us</button>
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

export default DryCleaning
