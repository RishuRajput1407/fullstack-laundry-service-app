import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'

const AppContext = createContext(null)

// Global button styling constants
export const BUTTON_STYLES = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-xl font-bold text-lg transition shadow-xl hover:scale-105',
  secondary: 'bg-transparent border-2 border-blue-600 text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition backdrop-blur-sm',
  gradient: 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300',
  contact: 'w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition',
}

export const AppProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedService, setSelectedService] = useState(null)
  const [userData, setUserData] = useState(null)
  const [showScrollTop, setShowScrollTop] = useState(false)
  // Section-specific divider settings
  const [dividerSettings, setDividerSettings] = useState({}) // { sectionId: { align, position } }

  // Scroll event effect
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Modal helpers
  const openModal = useCallback((service = null) => {
    if (service !== null) setSelectedService(service)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeModal = useCallback(() => {
    setIsModalOpen(false)
    document.body.style.overflow = 'auto'
    // keep selectedService if you want to persist selection, otherwise clear it
    setSelectedService(null)
  }, [])

  // Booking modal helper (wrapper around openModal)
  const openBookingModal = useCallback(() => {
    openModal()
  }, [openModal])

  // Scroll to top helper
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Loading helpers
  const startLoading = useCallback(() => setLoading(true), [])
  const stopLoading = useCallback(() => setLoading(false), [])

  // Helper function to set divider for a specific section
  const setDividerForSection = useCallback((sectionId, align, position) => {
    setDividerSettings(prev => ({
      ...prev,
      [sectionId]: { align, position }
    }))
  }, [])

  // Helper function to get divider for a specific section
  const getDividerForSection = useCallback((sectionId) => {
    return dividerSettings[sectionId] || { align: 'center', position: 'top' }
  }, [dividerSettings])

  const value = {
    isModalOpen,
    setIsModalOpen,
    loading,
    setLoading,
    selectedService,
    setSelectedService,
    userData,
    setUserData,
    showScrollTop,
    openModal,
    closeModal,
    openBookingModal,
    scrollToTop,
    startLoading,
    stopLoading,
    // ✅ Section-specific divider settings
    dividerSettings,
    setDividerSettings,
    setDividerForSection,
    getDividerForSection,
    // ✅ Button styles
    buttonStyles: BUTTON_STYLES,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return ctx
}
