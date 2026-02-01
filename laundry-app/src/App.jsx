// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Services from './pages/Services'
import Contact from './pages/Contact'
import LaundryService from './pages/LaundryService'
import DryCleaning from './pages/DryCleaning'
import ExpressLaundry from './pages/ExpressLaundry'
import CarpetCleaning from './pages/CarpetCleaning'
import ShoeCleaning from './pages/ShoeCleaning'
import SofaCleaning from './pages/SofaCleaning'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/laundry" element={<LaundryService />} />
          <Route path="/services/dry-cleaning" element={<DryCleaning />} />
          <Route path="/services/express" element={<ExpressLaundry />} />
          <Route path="/services/carpet" element={<CarpetCleaning />} />
          <Route path="/services/shoes" element={<ShoeCleaning />} />
          <Route path="/services/sofa" element={<SofaCleaning />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </AppProvider>
  )
}

export default App;
