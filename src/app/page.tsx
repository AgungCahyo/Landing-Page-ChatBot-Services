import Hero from './components/Hero'
import Services from './components/Services'
import Stories from './components/Stories'
import CTA from './components/CTA'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />
      <Services />
      <Stories />
      <CTA />
    </main>
  )
}