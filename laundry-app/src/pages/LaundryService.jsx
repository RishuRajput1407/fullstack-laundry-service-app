import { useEffect } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import Footer from '../components/Footer'
import BookingModal from '../components/BookingModal'
import AccentDivider from '../components/common/AccentDivider'

const LaundryService = () => {
  const { setDividerForSection, isModalOpen, openBookingModal } = useAppContext()
  const sectionId = 'laundry-service'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
    window.scrollTo(0, 0)
  }, [setDividerForSection])

  return (
    <div>
      <HeroSection
        title="Premium Wash & Fold Service"
        highlight="Gentle on Fabrics"
        subtitle="Professional washing, careful folding, and doorstep pickup for busy households."
        primaryCta="Schedule Pickup"
        secondaryCta="View Pricing"
        imageUrl="https://images.unsplash.com/photo-1581579183506-7c7ce8b1b9b4?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />

      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          
          <h1 className="text-5xl font-bold text-blue-900 text-center mb-6">Premium Wash & Fold Service</h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto mb-12">
            Experience the ultimate laundry care with our gentle wash and perfect fold service. Your clothes deserve the best treatment!
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            <div>
              <img 
                src="https://th.bing.com/th/id/OIP.xxgbTDz1XoXHKtvv-4MqfAHaE7?w=278&h=185&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
                alt="Wash and Fold"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">What We Offer</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Gentle Wash Cycle</h3>
                    <p className="text-gray-600">We use the latest washing technology with temperature control to protect your fabrics.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Eco-Friendly Detergents</h3>
                    <p className="text-gray-600">100% biodegradable and environment-friendly detergents that are safe for your skin.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Perfect Folding</h3>
                    <p className="text-gray-600">Professional hand-folding ensures your clothes are organized and wrinkle-free.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">✓</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Fresh Scent Guarantee</h3>
                    <p className="text-gray-600">Your clothes will smell fresh and clean with our premium fragrance options.</p>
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
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Simple Pricing</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">5 kg</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹399</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Wash & Fold</li>
                  <li>✓ Free Pickup</li>
                  <li>✓ Free Delivery</li>
                  <li>✓ 2-3 Days</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Select</button>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 shadow-2xl text-center transform scale-105">
                <span className="text-white text-sm font-bold bg-cyan-500 px-4 py-1 rounded-full">POPULAR</span>
                <h3 className="text-2xl font-bold text-white mb-4 mt-2">10 kg</h3>
                <p className="text-4xl font-bold text-white mb-6">₹699</p>
                <ul className="space-y-3 mb-8 text-white">
                  <li>✓ Wash & Fold</li>
                  <li>✓ Free Pickup</li>
                  <li>✓ Free Delivery</li>
                  <li>✓ 2-3 Days</li>
                </ul>
                <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-100 transition w-full">Select</button>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">20 kg</h3>
                <p className="text-4xl font-bold text-cyan-600 mb-6">₹1,299</p>
                <ul className="space-y-3 mb-8 text-gray-700">
                  <li>✓ Wash & Fold</li>
                  <li>✓ Free Pickup</li>
                  <li>✓ Free Delivery</li>
                  <li>✓ 2-3 Days</li>
                </ul>
                <button className={BUTTON_STYLES.primary}>Select</button>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div>
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Schedule Pickup</h3>
                <p className="text-gray-600">Book your service through our app or website.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">We Pick Up</h3>
                <p className="text-gray-600">Our delivery partner collects your laundry.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Expert Care</h3>
                <p className="text-gray-600">We wash and fold with professional care.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">4</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">We Deliver</h3>
                <p className="text-gray-600">Get fresh laundry delivered to your doorstep.</p>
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

export default LaundryService
