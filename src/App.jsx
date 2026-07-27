import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Tiers from './components/Tiers'
import Testimonials from './components/Testimonials'
import SocialProof from './components/SocialProof'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-abyss-950 text-chrome-200">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Tiers />
        <Testimonials />
        <SocialProof />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
