import React from 'react';
import './Header.css';

const Header = ({ onScrollToFooter }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <i className="fa fa-apple"></i>
          <span>Золотое яблоко</span>
        </div>
        
        <nav className="nav">
          <a href="#products">Продукты</a>
          <a href="#about">О нас</a>
          <a href="#contact">Контакты</a>
          <button className="scroll-btn" onClick={onScrollToFooter}>
            <i className="fa fa-arrow-down"></i> Контакты
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;