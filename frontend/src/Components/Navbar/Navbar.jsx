import React, { useContext, useState } from 'react'
import {assets} from '../../assets/assets'
import {Link} from 'react-router-dom';
import './Navbar.css'
import { Context } from '../../Context/Context';
const Navbar = () => {
  const [menu,setMenu]=useState("menu");

  return (
    <div className='navbar'>
         <Link to='/home'><img src={assets.logo} alt="" className='logo'/></Link>
                 <ul className='navbar-menu'>
                     <Link to='/home' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>home</Link>
                     <a href='#explore' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu</a>
                     <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
                     <a href='#footer' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>contact us</a>
                 </ul>
                 <div className='navbar-right'>
                     <img src={assets.search_icon} alt="" />
                     <div className='navbar-search-icon'>
                        <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                     </div>
                 </div>
    </div>
  )
}

export default Navbar