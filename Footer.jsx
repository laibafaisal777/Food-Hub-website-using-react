import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaYoutube } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-section">
        <div className="logo">
           <img src="/image/logo.jpg" alt="Food Hub" />
           <span>Food Hub</span>
        </div>
        <p><strong>Contact:</strong></p>
        <p>Address: 562 Wellington Road, San Francisco</p>
        <p>Phone: +01 2222 365 / (91) 01 2345 6789</p>
        <p>Hours: 10:00 - 18:00, Mon - Sat</p>
        <div className="socials">
          <FaFacebook /> <FaTwitter /> <FaInstagram /> <FaPinterest /> <FaYoutube />
        </div>
      </div>

      <div className="footer-section">
        <h3>About</h3>
        <a href="#about">About Us</a>
        <a href="#delivery">Delivery Information</a>
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms & Conditions</a>
      </div>

      <div className="footer-section">
        <h3>My Account</h3>
        <a href="#login">Sign In</a>
        <a href="#cart">View Cart</a>
        <a href="#wishlist">My Wishlist</a>
        <a href="#help">Help</a>
      </div>

      <div className="footer-section">
        <h3>Install App</h3>
        <p>Food Hub from Google Play</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="app-img"/>
        <p>Secured Payment Gateways</p>
        <img src="/image/pay.png" alt="Payment Gateways" className="pay-img"/>
      </div>
    </footer>
  );
};

export default Footer;