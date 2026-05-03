import React from 'react';
import { Gift } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">
            <Gift className="logo-icon" size={28} />
            <span className="logo-text">HappyGiftKart</span>
          </Link>
          <p className="brand-desc">
            Spreading smiles with personalized gifts made with love. Celebrate every moment with gifts they'll cherish forever.
          </p>
          <div className="social-icons">
            <a href="#"><FaFacebook size={20} /></a>
            <a href="#"><FaInstagram size={20} /></a>
            <a href="#"><FaTwitter size={20} /></a>
            <a href="#"><FaYoutube size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="#">Photo Frames</Link>
          <Link to="#">Personalized Gifts</Link>
          <Link to="#">Occasion Gifts</Link>
          <Link to="#">Gift Hampers</Link>
          <Link to="#">New Arrivals</Link>
          <Link to="#">Best Sellers</Link>
          <Link to="#">All Products</Link>
        </div>

        <div className="footer-col">
          <h4>Help</h4>
          <Link to="#">Shipping Policy</Link>
          <Link to="#">Returns & Refunds</Link>
          <Link to="#">Track Order</Link>
          <Link to="#">FAQs</Link>
          <Link to="#">Payment Options</Link>
          <Link to="#">Cancellation Policy</Link>
          <Link to="#">Contact Us</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="#">About Us</Link>
          <Link to="#">Our Story</Link>
          <Link to="#">Careers</Link>
          <Link to="#">Bulk Orders</Link>
          <Link to="#">Corporate Gifting</Link>
          <Link to="#">Blog</Link>
          <Link to="#">Sitemap</Link>
        </div>

        <div className="footer-col">
          <h4>My Account</h4>
          <Link to="#">My Orders</Link>
          <Link to="#">Wishlist</Link>
          <Link to="#">Account Details</Link>
          <Link to="#">Addresses</Link>
          <Link to="#">Gift Cards</Link>
          <Link to="#">Logout</Link>
        </div>

        <div className="footer-col newsletter-col">
          <h4>Stay Updated</h4>
          <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
          <div className="footer-subscribe">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="copyright">
          © 2025 HappyGiftKart. All Rights Reserved.
        </div>
        <div className="made-with-love">
          Made with <HeartIcon /> in India
        </div>
        <div className="payment-methods">
          <span>VISA</span>
          <span>Mastercard</span>
          <span>RuPay</span>
          <span>UPI</span>
          <span>Paytm</span>
        </div>
      </div>
    </footer>
  );
};

const HeartIcon = () => <span style={{ color: '#F80A4A' }}>❤</span>;

export default Footer;
