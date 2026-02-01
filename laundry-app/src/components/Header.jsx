import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext, BUTTON_STYLES } from '../context/AppContext';

const Header = () => {
  const { openBookingModal } = useAppContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  // outside click ?? dropdown ??? ????
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // dropdown options - updated to point to individual service pages
  const serviceOptions = [
    { label: 'Premium Wash & Fold', to: '/services/laundry' },
    { label: 'Deluxe Dry Cleaning', to: '/services/dry-cleaning' },
    { label: 'Express Laundry', to: '/services/express' },
    { label: 'Carpet Cleaning', to: '/services/carpet' },
    { label: 'Shoe Cleaning', to: '/services/shoes' },
    { label: 'Sofa Cleaning', to: '/services/sofa' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex items-center space-x-3">
            <img
              src="/imgg.png"
              alt="FreshClean Logo"
              className="h-12 object-contain rounded-sm"
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8 text-gray-700 font-medium">
            <li>
              <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-blue-600 transition">About</Link>
            </li>

            <li>
              <Link to="/blog" className="hover:text-blue-600 transition">Blog</Link>
            </li>

            {/* SERVICES DROPDOWN */}
            <li className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="hover:text-blue-600 transition flex items-center gap-1 font-medium text-gray-700"
              >
                Services
                <svg
                  className="w-4 h-4 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {isServicesOpen && (
                <ul className="absolute left-0 mt-3 w-56 bg-white border border-gray-100 rounded-lg shadow-xl py-2 animate-fadeIn">
                  {serviceOptions.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        onClick={() => setIsServicesOpen(false)}
                        className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
            </li>
          </ul>

          {/* Book Now Button */}
          <button 
            onClick={openBookingModal}
            className={BUTTON_STYLES.primary + ' px-6 py-2.5 text-base'}
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800 text-3xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-gray-200 shadow-2xl`}
      >
        <ul className="px-6 py-8 space-y-5">
          <li>
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-800 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 rounded-xl px-4 font-semibold"
            >
              ?? Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-800 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 rounded-xl px-4 font-semibold"
            >
              ?? About
            </Link>
          </li>
          <li>
            <Link
              to="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-800 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 rounded-xl px-4 font-semibold"
            >
              ?? Blog
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-800 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 rounded-xl px-4 font-semibold"
            >
              ?? Services
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-800 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 rounded-xl px-4 font-semibold"
            >
              ?? Contact
            </Link>
          </li>
          <li className="pt-4 border-t-2 border-gray-200">
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                openBookingModal();
              }}
              className={BUTTON_STYLES.primary + ' w-full'}
            >
              ?? Book Now
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
