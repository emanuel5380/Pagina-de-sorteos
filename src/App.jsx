import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemScroll from './components/ProblemScroll'
import Demo from './components/Demo'
import Panel from './components/Panel'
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
        <ProblemScroll />
        <Demo />
        <Panel />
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
