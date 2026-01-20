import React, { useState } from 'react'
import './Home.css';
import Header from '../../Components/Header/Header';
import Explore from '../../Components/Explore/Explore';
import ProductDisplay from '../../Components/ProductDisplay/ProductDisplay';
import AppDownload from '../../Components/AppDownload/AppDownload';
const Home = () => {
  const [category,setCategory]=useState("All");
  return (
    <div className='home'>
      <Header/>
      <Explore category={category} setCategory={setCategory}/>
      <ProductDisplay category={category}/>
      <AppDownload/>
    </div>
  )
}

export default Home