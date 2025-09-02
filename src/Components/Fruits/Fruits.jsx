import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgFruits from '../../assets/Fruits-Banner.jpg'

const Fruits = () => {
  return (
    <div>
        <h1>
          <CategoryPage title="Fruits & Veggies" bgImage={BgFruits} categories={['Fruits','Vegatables']}/>
        </h1>
    </div>
  )
}
export default Fruits