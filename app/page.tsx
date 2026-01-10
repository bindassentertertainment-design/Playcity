import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Games from '@/components/Games'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import RedirectToHome from '@/components/RedirectToHome'

export default function Home() {
  return (
    <main>
      <RedirectToHome />
      <Navbar />
      <Hero />
      <About />
      <Games />
      <Contact />
      {/* Separator Above Footer */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent relative">
        <div className="absolute top-0 left-0 right-0 h-full bg-gradient-to-r from-transparent via-secondary/40 to-transparent"></div>
      </div>
      <Footer />
    </main>
  )
}

