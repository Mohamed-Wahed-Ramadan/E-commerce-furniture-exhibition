import React from 'react';
import "./navbar.css"; 

const Footer = () => {
  return (
    <>
      <br />
      <br />
      <br />
      <footer>
        <div className="footer-con">
          <div>
            <h2>Created By</h2>
            <p>Eng/Mohamed Ahmed Sharkawy</p>
            <p>Eng/Mohamed Hamada Mohamed</p>
            <p>Eng/Mohamed Wahed Ramadan</p>
            <p>Eng/Waleed Ayman Osman</p>
            <p>Eng/Salma Essam Ali</p>
          </div>
          
          <div>
            <h2>FurniStore</h2>
            <a href="./discount.html" className="footer-link">Discount</a>
            <br />
            <a href="./cart.html" className="footer-link">Cart</a>
          </div>
          
          <div>
            <h2>Contact Us</h2>
            <h3 className="icons">
              <span>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook fa-2x"></i>
                </a>
              </span>
              <span>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-twitter fa-2x"></i>
                </a>
              </span>
              <span>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-instagram fa-2x"></i>
                </a>
              </span>
            </h3>
            <p>
              <i className="fas fa-envelope"></i> FurniStore@gmail.com
            </p>
            <p>
              <i className="fa-solid fa-location-dot"></i> Address: Egypt - Cairo - Maadi
            </p>
            <p>
              <i className="fas fa-phone"></i> 01123002663
            </p>
          </div>
        </div>
      </footer>
      
      <p className="copyright">© 2025 FurniStore. All rights reserved.</p>
    </>
  );
};

export default Footer;