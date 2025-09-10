import React, { useState } from 'react'
import './Home.css'
import Header from '../../compoents/Header/Header'
import ExploreMenu from '../../compoents/ExploreMenu/ExploreMenu'
import FoodDisplay1 from '../../compoents/FoodDisplay/FoodDisplay1'


const Home = () => {
  const [category,setCategory]=useState("All");
  return (
    <div>
      < Header/>
      <ExploreMenu category={category} setCategory={setCategory}/>
      <FoodDisplay1 category={category}/>
    </div>
  )
}

export default Home
