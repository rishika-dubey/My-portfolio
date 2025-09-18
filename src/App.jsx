import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero-Section/hero'
import About from './Components/About/about'
import Work from './Components/My-Work/Work'
import Contact from './Components/contact/Contact'
import Footer from './Components/Footer-section/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
