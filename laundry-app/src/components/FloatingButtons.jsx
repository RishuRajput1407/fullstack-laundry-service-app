import React from 'react'
import { useAppContext } from '../context/AppContext'

const FloatingButtons = () => {
  const { showScrollTop, scrollToTop } = useAppContext()
  
  return (
  <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
    {showScrollTop && (
      <button 
        className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1 hover:scale-110"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <i className="fas fa-arrow-up text-xl"></i>
      </button>
    )}

    <a 
      href="https://wa.me/+917070688221" 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-green-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1 hover:scale-110"
      aria-label="Contact on WhatsApp"
    >
      <i className="fab fa-whatsapp text-2xl"></i>
    </a>
  </div>
  )
}

export default FloatingButtons