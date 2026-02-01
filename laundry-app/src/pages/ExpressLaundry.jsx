import { useEffect } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import AccentDivider from '../components/common/AccentDivider'

const ExpressLaundry = () => {
  const { setDividerForSection, isModalOpen, openBookingModal } = useAppContext()
  const sectionId = 'express-laundry'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
    window.scrollTo(0, 0)
  }, [setDividerForSection])

  return (
    <div>
      <HeroSection
        title="Express Laundry"
        highlight="4-6 Hour Turnaround"
        subtitle="Need clothes fast? Choose our express option for same-day cleaning and delivery."
        primaryCta="Schedule Pickup"
        secondaryCta="Choose Express"
        imageUrl="https://images.unsplash.com/photo-1520975911762-63b7f9d14b3e?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />

      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          
          <h1 className="text-5xl font-bold text-blue-900 text-center mb-6">Express Laundry Service</h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto mb-12">
            Need it quick? Get your laundry cleaned, pressed, and delivered in just a few hours!
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            <div>
              <img 
                src="https://th.bing.com/th/id/OIP.74A0BxFlc_kvXJ2i0sGG9wHaEK?w=277&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
                alt="Express Laundry"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What We Offer</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">⚡</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Same-Day Turnaround</h3>
                    <p className="text-gray-600">Get your clothes cleaned in just 4-6 hours. Perfect for urgent needs!</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">⚡</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Priority Handling</h3>
                    <p className="text-gray-600">Your laundry gets priority in our queue for faster processing.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">⚡</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Real-Time Tracking</h3>
                    <p className="text-gray-600">Track your laundry status from pickup to delivery in real-time.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">⚡</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Express Delivery</h3>
                    <p className="text-gray-600">Fast doorstep delivery with flexible timing options.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={openBookingModal}
                className={BUTTON_STYLES.primary}
              >
                Book Express Service
              </button>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Express Pricing</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">5 kg</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹599</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ 4-6 Hours</li>
                  <li>✓ Priority Care</li>
                  <li>✓ Free Pickup</li>
                  <li>✓ Express Delivery</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Select</button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 shadow-2xl text-center transform scale-105">
                <span className="text-white text-sm font-bold bg-cyan-500 px-4 py-1 rounded-full">FASTEST</span>
                <h3 className="text-2xl font-bold text-white mb-4 mt-2">10 kg</h3>
                <p className="text-4xl font-bold text-white mb-6">₹999</p>
                <ul className="space-y-3 mb-8 text-white">
                  <li>✓ 4-6 Hours</li>
                  <li>✓ Priority Care</li>
                  <li>✓ Free Pickup</li>
                  <li>✓ Express Delivery</li>
                </ul>
                <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-100 transition w-full">Select</button>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">20 kg</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹1,799</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ 4-6 Hours</li>
                  <li>✓ Priority Care</li>
                  <li>✓ Free Pickup</li>
                  <li>✓ Express Delivery</li>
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

export default ExpressLaundry
