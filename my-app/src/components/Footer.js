import React, { forwardRef } from 'react';
import './Footer.css';

const Footer = forwardRef((props, ref) => {
  return (
    <footer className="footer" ref={ref}>
      <div className="footer-content">
        <div className="footer-section">
          <h3>Золотое яблоко</h3>
          <p>Лучшие товары по лучшим ценам</p>
        </div>

        <div className="footer-section">
          <h4>Навигация</h4>
          <ul>
            <li><a href="#products">Продукты</a></li>
            <li><a href="#about">О компании</a></li>
            <li><a href="#delivery">Доставка</a></li>
            <li><a href="#contacts">Контакты</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Контакты</h4>
          <ul>
            <li><i className="fa fa-phone"></i> +7 (999) 123-12-23</li>
            <li><i className="fa fa-envelope"></i> ithub@gmail.com</li>
            <li><i className="fa fa-map-marker"></i> Ростов-на-дону, Россия</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Социальные сети</h4>
          <div className="social-links">
            <a href="#facebook"><i className="fa fa-facebook"></i></a>
            <a href="#twitter"><i className="fa fa-twitter"></i></a>
            <a href="#instagram"><i className="fa fa-instagram"></i></a>
            <a href="#youtube"><i className="fa fa-youtube"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 golden apple.</p>
      </div>
    </footer>
  );
});

export default Footer;