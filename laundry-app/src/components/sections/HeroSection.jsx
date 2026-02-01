import React, { useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import AccentDivider from '../common/AccentDivider'

const HeroSection = ({
  title = 'Laundry Simplified — Clean. Fast. Reliable.',
  highlight = 'Clean. Fast. Reliable.',
  subtitle = 'Schedule pickup, get delivery — premium cleaning at your doorstep.',
  primaryCta = 'Book Now',
  secondaryCta = 'Explore Services',
  imageUrl = 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=1400&q=80',
  sectionId = 'hero',
}) => {
  const { openBookingModal, setDividerForSection } = useAppContext()

  useEffect(() => {
    setDividerForSection(sectionId, 'left', 'top')
  }, [setDividerForSection, sectionId])

  return (
    <section
      className="text-gray-900 py-12 md:py-20 relative overflow-hidden flex items-center min-h-[60vh]"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(255,255,255,0.9), rgba(173,216,230,0.85)), url('${imageUrl}')`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    >
    {/* Floating lights */}
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-10 left-10 w-48 h-48 bg-blue-300 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-green-200 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
    </div>

  <div className="container mx-auto px-6 flex flex-col md:flex-row items-center relative z-10">
      <div className="md:w-1/2 mb-10 md:mb-0">
        {/* Accent Divider */}
        <AccentDivider sectionId={sectionId} className="mb-6" />
        <div className="inline-block bg-blue-100/70 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
          <span className="text-sm font-semibold text-blue-700">
            🧽 Trusted by 5,000+ Happy Homes
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight text-blue-900">
          Sparkling Clean <span className="text-cyan-600">Home & offices</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-700 leading-relaxed">
          Sit back and relax — our expert cleaners make your space spotless,
          fresh, and full of positive energy.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={openBookingModal}
            className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-xl font-bold text-lg transition shadow-xl hover:scale-105"
          >
            Book Cleaning Now ✨
          </button>
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border-2 border-blue-600 text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition backdrop-blur-sm"
          >
            See Our Services
          </button>
        </div>
      </div>

      <div className="md:w-1/2 flex justify-center">
        <img
          src="https://i2.obozrevatel.com/gallery/2024/4/9/satisfied-bearded-red-haired-man-makes-okay-gesture-shows-approval-sig.jpg"
          alt="Professional Cleaning"
          className="rounded-3xl shadow-2xl w-full max-w-sm transform hover:scale-105 transition-transform duration-300"
        />
      </div>
    </div>
  </section>
  )
}

export default HeroSection;
