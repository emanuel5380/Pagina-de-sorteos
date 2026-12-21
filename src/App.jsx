import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyOwnSite from './components/WhyOwnSite'
import Gateway from './components/Gateway'
import Features from './components/Features'
import Demo from './components/Demo'
import Plans from './components/Plans'
import Process from './components/Process'
import About from './components/About'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyOwnSite />
        <Gateway />
        <Features />
        <Demo />
        <Plans />
        <Process />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
