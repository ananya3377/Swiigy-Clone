import React from 'react'
import './Footer.css'
import { assets } from '../../assets/frontend_assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
        <img src={assets.logo} alt="" />
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequatur, perferendis aut? Praesentium consequatur ratione dolorum odit tempore velit doloremque itaque et voluptatum repellat, veniam quod mollitia. Aperiam omnis voluptas similique!</p>
        <div className="footer-social-icon">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon}alt="" />
            <img src={assets.linkedin_icon} alt="" />
        </div>
        </div>

        <div className="footer-content-centre">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delevery</li>
                <li>Privacy Policies</li>
            </ul>
        </div>

        <div className="footer-content-right">
            <h2>Get In Touch</h2>
            <ul>
                <li>+1-212-456-8903</li>
                <li>contact@tomato.com</li>
            </ul>
        </div>
        
      </div>
    <hr />
    <p className="footer-copyright">
        CopyRight 2025 Tomato.com-All Rights Reserved.
    </p>

    </div>
  )
}

export default Footer
