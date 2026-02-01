// src/pages/Blog.jsx
import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import FloatingButtons from '../components/FloatingButtons'
import AccentDivider from '../components/common/AccentDivider'
import BlogGrid from '../components/Blog/BlogGrid'
import NewsletterSection from '../components/Blog/NewsletterSection'
import { useAppContext } from '../context/AppContext'


const Blog = () => {
  const { setDividerForSection } = useAppContext()
  const sectionId = 'blog'
  
  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top')
  }, [setDividerForSection])
  
  return (
    <div>
      <HeroSection
        title="Laundry Tips & Guides"
        highlight="Helpful Articles"
        subtitle="Read our latest tips on fabric care, stain removal, and efficient laundry routines."
        primaryCta="Subscribe"
        secondaryCta="Browse Posts"
        imageUrl="https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1400&q=80"
      />
      <StatsSection />
      {/* <Header /> */}
      <div className="bg-white pt-20">
        <div className="container mx-auto px-4 py-16">
          <AccentDivider sectionId={sectionId} />
          <h1 className="text-4xl font-bold text-center mb-4">Our Blog</h1>
          <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto mb-12">
            Stay updated with the latest news and tips about laundry care.
          </p>

          <BlogGrid />
        </div>
      </div>
      <NewsletterSection />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default Blog