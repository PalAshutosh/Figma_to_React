import React from 'react'
import Hero from '../components/home/Hero'
import Partners from "../components/home/Partners";
import Services from '../components/home/Services';
import Resort from "../components/home/Resort"
import Destination from '../components/home/Destination';
import Nextholiday from '../components/home/Nextholiday';
import EuropeTours from '../components/home/EuropeTour';
import TrendingTours from '../components/home/TrendingTours';
import Testimonials from '../components/home/Testimonials';

const Homepage = () => {
  return (
   <>
     <Hero/>
     <Partners />
     <Services />
     <Destination />
     <Resort />
     <Nextholiday />
     <EuropeTours />
     <TrendingTours />
     <Testimonials />
   </>
  )
}

export default Homepage;