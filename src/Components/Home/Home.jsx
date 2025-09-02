import React from 'react'
import Navber from '../Navbar/Navber'
import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Values from '../Values/Values'
import Product from '../Product/Product'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Testimonials from '../Testimonials/Testimonials'
import Footer from '../Footer/footer'

const Home = () => {
  return (
    <div>
  
     <Hero />
     <Category />  
     <Values />
     <Product />
     <Discount />
     <Process />
     <Testimonials />



    </div>
  )
}

export default Home