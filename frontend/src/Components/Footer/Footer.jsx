import React from 'react'
import { assets } from '../../assets/assets'
import './Footer.css'
import {Link} from 'react-router-dom';
const Footer = () => {
  return (
    <div className='footer' id='footer'>
       <div className="footer-content">
        <div className="footer-left">
            <Link to='/home' onClick={() => window.scrollTo(0, 0)}><img src={assets.logo} alt="" className='logo'/></Link>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum magnam veritatis ex debitis, minima amet tempora voluptate cupiditate natus. Ab vel itaque minus saepe at quam officia vitae atque? Vero.</p>
            <div className="footer-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+1-212-987-6653</li>
                <li>greencart99@gmail.com</li>
            </ul>
        </div>
       </div> 
       <hr />
       <p className="footer-copyright">Copyright © 2026 FreshCart Technologies. All rights reserved.</p>
    </div>
  )
}

export default Footer;