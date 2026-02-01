// src/components/Footer.jsx

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-xl mb-4">FreshClean</h3>
            <p className="text-gray-400">Professional laundry services at your doorstep.</p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="footer-link hover:text-white transition-all">Home</a></li>
              <li><a href="/about" className="footer-link hover:text-white transition-all">About</a></li>
              <li><a href="/services" className="footer-link hover:text-white transition-all">Services</a></li>
              <li><a href="/contact" className="footer-link hover:text-white transition-all">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="/services" className="footer-link hover:text-white transition-all">Dry Cleaning</a></li>
              <li><a href="/services" className="footer-link hover:text-white transition-all">Wash & Fold</a></li>
              <li><a href="/services" className="footer-link hover:text-white transition-all">Express Service</a></li>
              <li><a href="/services" className="footer-link hover:text-white transition-all">Pickup & Delivery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <i className="fas fa-phone text-green-500"></i>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-envelope text-green-500"></i>
                <span>info@freshclean.com</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-map-marker-alt text-green-500"></i>
                <span>123 Laundry St, City</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} FreshClean. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer