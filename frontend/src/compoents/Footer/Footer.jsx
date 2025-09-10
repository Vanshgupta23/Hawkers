import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">

            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Hawkers is a vibrant online platform that connects food lovers with local street vendors and unique eateries, offering a delightful array of culinary experiences. Unlike traditional food delivery services, Hawkers focuses on promoting authentic street food culture, allowing customers to discover and savor diverse flavors from the comfort of their homes. With a commitment to supporting local businesses, Hawkers brings the best of street food to your doorstep, celebrating the art of casual dining.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
                   
            </div>
                <div className="footer-content-right">
                    <h2>CONTACT US</h2>
                    <ul>
                      <li>+91-6388094456</li>
                        <li>+91-9695585920</li>
                        <li>admin123@hawkers.com</li>
                    </ul>
                </div>
                    
        </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2025 Hawkers.com  © - All Right Resvered
      </p>
    </div>
    
  )
}
export default Footer
