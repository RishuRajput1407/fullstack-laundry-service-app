import { useState } from 'react'

const NewsletterSection = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-center text-blue-100 mb-8">
          Get the latest laundry tips, care guides, and special offers delivered to your inbox.
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 font-bold rounded-lg transition-colors duration-300"
          >
            Subscribe
          </button>
        </form>

        {submitted && (
          <div className="mt-4 p-4 bg-blue-500 rounded-lg text-center">
            Thank you for subscribing! Check your email for confirmation.
          </div>
        )}
      </div>
    </section>
  )
}

export default NewsletterSection
