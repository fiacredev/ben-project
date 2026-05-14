import React from 'react'
import Header from '@/components/shared/header'
import Hero from '@/components/shared/hero'
import About from '@/components/shared/about'
import Services from '@/components/shared/services'
import FAQ from '@/components/shared/FQA'
import ContactPage from '@/components/shared/contact'
import Footer from '@/components/shared/footer'

function page() {
  return (
 <div>
    <Header />
    <Hero />
    <About />
    <Services />
    <FAQ />
    <ContactPage />
    <Footer />
 </div>
  )
}

export default page
