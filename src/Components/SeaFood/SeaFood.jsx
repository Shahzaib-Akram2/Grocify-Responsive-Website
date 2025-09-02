import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeaFood from '../../assets/seafood-Banner.jpg'

const Seafood = () => {
  return (
    <div>
  <CategoryPage title="Meat & SeaFood" bgImage={BgSeaFood} categories={['Meat','SeaFood']}/>
   

    </div>
  )
}

export default Seafood