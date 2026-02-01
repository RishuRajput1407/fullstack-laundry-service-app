import { useState, useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import AccentDivider from '../common/AccentDivider'

// Animated Stats Counter
const StatCounter = ({ target, label, suffix = '' }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000 // animation duration (ms)
    const frameRate = 20 // interval in ms
    const totalFrames = duration / frameRate
    const increment = target / totalFrames
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, frameRate)

    return () => clearInterval(timer)
  }, [target])

  return (
    <div className="transform hover:scale-110 transition duration-500">
      <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
        {count.toFixed(target % 1 === 0 ? 0 : 1)}{suffix}
      </div>
      <p className="text-gray-100 text-lg font-semibold mt-2">{label}</p>
    </div>
  )
}

const StatsSection = () => {
  const { setDividerForSection } = useAppContext()
  const sectionId = 'stats'

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
  }, [setDividerForSection])

  return (
  <section
    className="py-16 relative text-white overflow-hidden"
    style={{
      backgroundImage: `linear-gradient(120deg, rgba(30,58,138,0.85), rgba(5,150,105,0.85)), url('https://images.unsplash.com/photo-1604079627145-7c63b8eafc64?auto=format&fit=crop&w=2000&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    {/* floating background glow */}
    <div className="absolute inset-0 opacity-30">
      <div className="absolute top-10 left-10 w-48 h-48 bg-green-300 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
    </div>

    <div className="container mx-auto px-6 relative z-10 text-center">
      {/* Accent Divider */}
      <AccentDivider sectionId={sectionId} className="mb-6" />
      <h2 className="text-3xl md:text-5xl font-extrabold mb-12 bg-gradient-to-r from-green-200 to-blue-200 bg-clip-text text-transparent">
        Trusted by Thousands of Happy Clients
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        <StatCounter target={5000} label="Satisfied Clients" />
        <StatCounter target={12000} label="Spaces Cleaned" />
        <StatCounter target={10} label="Years of Excellence" suffix="+" />
        <StatCounter target={4.8} label="Customer Rating" />
      </div>

      <div className="mt-12">
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-xl transition hover:scale-105"
        >
          Get Your Free Quote 💬
        </button>
      </div>
    </div>
  </section>
  )
}

export default StatsSection;
