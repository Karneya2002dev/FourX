import React from 'react'
import Carousel from './Carousel'
import ImageCarousel from './ImageCarousel'
import HeroSection from './HeroSection'
import WhatWeDoSection from './WhatWeDoSection'
import DiscoverSection from './DiscoverSection'

const HomeScreen = () => {
  return (
    <>
    <div className="w-full">
  <Carousel />
  </div>
  <ImageCarousel />
  <HeroSection />
  <WhatWeDoSection />
  <DiscoverSection />
    
    
    </>
  )
}

export default HomeScreen