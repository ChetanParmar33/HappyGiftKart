import React from 'react';
import { Badge } from 'antd';
import { Search, Heart, User, ShoppingCart, Gift, Menu, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { CInput } from '../Cantdcomponent';
import './Header.css';

const Header: React.FC = () => {
  return (
    <div className="header-container">
      <div className="top-bar">
        <Container className="d-flex justify-content-between align-items-center">
          <div className="top-bar-left">
            <Gift size={16} /> Free Shipping on Orders Above ₹499
          </div>
          <div className="top-bar-right">
            <Link to="#">Contact Us</Link>
            <span className="divider">|</span>
            <Link to="/login">Login / Sign Up</Link>
            <span className="divider">|</span>
            <Link to="#">Track Order</Link>
          </div>
        </Container>
      </div>

      <div className="main-header">
        <Container className="d-flex justify-content-between align-items-center">
          <div className="header-left">
            <Link to="/" className="logo">
              <Gift className="logo-icon" size={28} />
              <span className="logo-text">HappyGiftKart</span>
            </Link>
          </div>
          
          <div className="header-center d-none d-lg-block">
            <nav className="desktop-nav">
              <Link to="#">Photo Frames <ChevronDown size={14}/></Link>
              <Link to="#">Personalized Gifts <ChevronDown size={14}/></Link>
              <Link to="#">Collections <ChevronDown size={14}/></Link>
              <Link to="#">Occasion Gifts <ChevronDown size={14}/></Link>
              <Link to="#">About Us</Link>
              <Link to="#">Shipping & FAQs</Link>
              <Link to="#">More <ChevronDown size={14}/></Link>
            </nav>
          </div>

          <div className="header-right d-flex align-items-center">
            <div className="search-container d-none d-md-block">
              <CInput 
                placeholder="Search gifts..." 
                prefix={<Search size={18} color="#666" />} 
                className="search-input"
              />
            </div>
            <div className="header-icons">
              <Heart size={24} className="icon-btn" />
              <User size={24} className="icon-btn" />
              <Badge count={0} showZero color="#F80A4A">
                <ShoppingCart size={24} className="icon-btn" />
              </Badge>
            </div>
            <div className="mobile-menu-btn d-lg-none">
              <Menu size={24} />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Header;
