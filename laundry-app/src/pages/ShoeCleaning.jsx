import { useEffect } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import AccentDivider from '../components/common/AccentDivider'

const ShoeCleaning = () => {
  const { setDividerForSection, isModalOpen, openBookingModal } = useAppContext()
  const sectionId = 'shoe-cleaning'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
    window.scrollTo(0, 0)
  }, [setDividerForSection])

  return (
    <div>
      <HeroSection
        title="Shoe Cleaning & Restoration"
        highlight="Shine & Revive"
        subtitle="From quick clean to full restoration — make your footwear look new again."
        primaryCta="Schedule Pickup"
        secondaryCta="View Options"
        imageUrl="https://images.unsplash.com/photo-1526178611113-4aa56f2e1f8b?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />

      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          
          <h1 className="text-5xl font-bold text-blue-900 text-center mb-6">Professional Shoe Cleaning & Care</h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto mb-12">
            Restore your shoes to their original glory with our specialized cleaning and restoration services.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1350&q=80"
                alt="Shoe Cleaning"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What We Offer</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Sneaker Restoration</h3>
                    <p className="text-gray-600">Professional cleaning for all types of sneakers including leather, canvas, and mesh.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Leather Conditioning</h3>
                    <p className="text-gray-600">Deep conditioning treatment to restore shine and protect leather shoes.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Sole & Heel Repair</h3>
                    <p className="text-gray-600">Expert repair services for damaged soles and worn heels.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Water Protection</h3>
                    <p className="text-gray-600">Waterproofing treatment to protect your shoes from moisture and stains.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={openBookingModal}
                className={BUTTON_STYLES.primary}
              >
                Book Shoe Cleaning
              </button>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Shoe Cleaning Prices</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Basic Clean</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹199</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Surface Cleaning</li>
                  <li>✓ Dust Removal</li>
                  <li>✓ Basic Polishing</li>
                  <li>✓ 2 Days</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Select</button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 shadow-2xl text-center transform scale-105">
                <span className="text-white text-sm font-bold bg-cyan-500 px-4 py-1 rounded-full">POPULAR</span>
                <h3 className="text-2xl font-bold text-white mb-4 mt-2">Premium Clean</h3>
                <p className="text-4xl font-bold text-white mb-6">₹399</p>
                <ul className="space-y-3 mb-8 text-white">
                  <li>✓ Deep Clean</li>
                  <li>✓ Leather Conditioning</li>
                  <li>✓ Stain Removal</li>
                  <li>✓ 3 Days</li>
                </ul>
                <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-100 transition w-full">Select</button>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Restoration</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹699</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Complete Restoration</li>
                  <li>✓ Sole & Heel Repair</li>
                  <li>✓ Waterproofing</li>
                  <li>✓ 5-7 Days</li>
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

export default ShoeCleaning
