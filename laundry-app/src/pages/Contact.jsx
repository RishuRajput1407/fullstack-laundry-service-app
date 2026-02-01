import { useEffect, useState } from 'react'
import { useAppContext, BUTTON_STYLES } from '../context/AppContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import AccentDivider from '../components/common/AccentDivider'
import NewsletterSection from '../components/Blog/NewsletterSection'

const Contact = () => {
  const { setDividerForSection } = useAppContext()
  const sectionId = 'contact'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
  }, [setDividerForSection])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div>
      <HeroSection
        title="Get In Touch"
        highlight="We’re Here To Help"
        subtitle="Questions about pickup, pricing, or services? Reach out and we’ll respond quickly."
        primaryCta="Schedule Pickup"
        secondaryCta="Contact Us"
        imageUrl="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />

      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          <h1 className="text-4xl font-bold text-center mb-4">Get In Touch</h1>
          <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto mb-12">
            Have questions? We'd love to hear from you. Get in touch with our team today.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-10 shadow-lg">
              <h2 className="text-2xl font-bold mb-8 text-blue-900">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`${BUTTON_STYLES.contact} w-full`}
                >
                  Send Message
                </button>

                {submitted && (
                  <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center">
                    Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </div>
                )}
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-8 text-blue-900">Contact Information</h2>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-blue-600 mt-1">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">Address</h3>
                    <p className="text-gray-600">123 Laundry Street<br />Fresh City, FC 12345<br />United States</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-cyan-600">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-cyan-600 mt-1">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">Phone</h3>
                    <p className="text-gray-600">+1 (555) 123-4567<br /><span className="text-sm">Available 24/7</span></p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-green-600 mt-1">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">Email</h3>
                    <p className="text-gray-600">info@freshclean.com<br />support@freshclean.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-600">
                <div className="flex items-start gap-4">
                  <div className="text-3xl text-purple-600 mt-1">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">Business Hours</h3>
                    <p className="text-gray-600">Mon - Fri: 7:00 AM - 9:00 PM<br />Sat: 8:00 AM - 8:00 PM<br />Sun: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="/" className="hover:underline flex items-center gap-2"><i className="fas fa-arrow-right"></i> Home</a></li>
                  <li><a href="/services" className="hover:underline flex items-center gap-2"><i className="fas fa-arrow-right"></i> Our Services</a></li>
                  <li><a href="/blog" className="hover:underline flex items-center gap-2"><i className="fas fa-arrow-right"></i> Blog & Tips</a></li>
                  <li><a href="/about" className="hover:underline flex items-center gap-2"><i className="fas fa-arrow-right"></i> About Us</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewsletterSection />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default Contact