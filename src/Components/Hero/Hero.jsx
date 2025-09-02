import React from 'react'
import Grocery from "../../assets/grocery.png"
import Button from '../Button/Button'
const Hero = () => {
  return (
   <section>
    <div className=' min-h-screen max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col  items-center md:pt-25 pt-35'>
    {/* Hero content */}
    <div className=''>
    <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full'>Export Best Quality... </span>
    <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-5'>
       Testy Organic <span className='text-orange-500' >Fruits</span> & <span className='text-orange-500'>Veggies</span> <br/>in your City
    </h1>
    <p className='text-zinc-600 md:text-lg text-md max-w-[530px] mt-5 mb-10'>
      Welcome To the our Board of grocery Website
    </p>
    <Button content="Shop Now" />
    </div> 
    {/* hero Image */}
    <div>
      <img src={Grocery} className='md:h-screen w-6xl' alt='hero image' />
    </div>
    </div>




  </section>

  )
}

export default Hero