import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AboutUs from './pages/AboutUs'
import Overview from './pages/Overview'
import Principal from './pages/Principal'
import Gallery from './pages/Gallery'
import Fees from './pages/Fees'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<AboutUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/about/overview" element={<Overview />} />
          <Route path="/about/principal" element={<Principal />} />
          <Route path="/about/gallery" element={<Gallery />} />
          <Route path="/about/fees" element={<Fees />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
