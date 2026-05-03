import React from 'react';
import { Gift } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Container>
          <Row>
            <Col lg={4} md={12} className="brand-col mb-4 mb-lg-0">
              <Link to="/" className="footer-logo">
                <Gift className="logo-icon" size={28} />
                <span className="logo-text">HappyGiftKart</span>
              </Link>
              <p className="brand-desc mt-3">
                Spreading smiles with personalized gifts made with love. Celebrate every moment with gifts they'll cherish forever.
              </p>
              <div className="social-icons">
                <a href="#"><FaFacebook size={20} /></a>
                <a href="#"><FaInstagram size={20} /></a>
                <a href="#"><FaTwitter size={20} /></a>
                <a href="#"><FaYoutube size={20} /></a>
              </div>
            </Col>

            <Col lg={8} md={12}>
              <Row>
                <Col md={3} sm={6} className="footer-col mb-4 mb-md-0">
                  <h4>Shop</h4>
                  <ul className="list-unstyled">
                    <li><Link to="#">Photo Frames</Link></li>
                    <li><Link to="#">Personalized Gifts</Link></li>
                    <li><Link to="#">Occasion Gifts</Link></li>
                    <li><Link to="#">Gift Hampers</Link></li>
                    <li><Link to="#">New Arrivals</Link></li>
                    <li><Link to="#">Best Sellers</Link></li>
                    <li><Link to="#">All Products</Link></li>
                  </ul>
                </Col>

                <Col md={3} sm={6} className="footer-col mb-4 mb-md-0">
                  <h4>Help</h4>
                  <ul className="list-unstyled">
                    <li><Link to="#">Shipping Policy</Link></li>
                    <li><Link to="#">Returns & Refunds</Link></li>
                    <li><Link to="#">Track Order</Link></li>
                    <li><Link to="#">FAQs</Link></li>
                    <li><Link to="#">Payment Options</Link></li>
                    <li><Link to="#">Cancellation Policy</Link></li>
                    <li><Link to="#">Contact Us</Link></li>
                  </ul>
                </Col>

                <Col md={3} sm={6} className="footer-col mb-4 mb-md-0">
                  <h4>Company</h4>
                  <ul className="list-unstyled">
                    <li><Link to="#">About Us</Link></li>
                    <li><Link to="#">Our Story</Link></li>
                    <li><Link to="#">Careers</Link></li>
                    <li><Link to="#">Bulk Orders</Link></li>
                    <li><Link to="#">Corporate Gifting</Link></li>
                    <li><Link to="#">Blog</Link></li>
                    <li><Link to="#">Sitemap</Link></li>
                  </ul>
                </Col>

                <Col md={3} sm={6} className="footer-col">
                  <h4>My Account</h4>
                  <ul className="list-unstyled">
                    <li><Link to="#">My Orders</Link></li>
                    <li><Link to="#">Wishlist</Link></li>
                    <li><Link to="#">Account Details</Link></li>
                    <li><Link to="#">Addresses</Link></li>
                    <li><Link to="#">Gift Cards</Link></li>
                    <li><Link to="#">Logout</Link></li>
                  </ul>
                </Col>
              </Row>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col lg={12}>
              <div className="newsletter-col text-center">
                <h4>Stay Updated</h4>
                <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                <div className="footer-subscribe d-flex justify-content-center mx-auto" style={{maxWidth: '400px'}}>
                  <input type="email" placeholder="Enter your email" className="form-control me-2" />
                  <button className="btn btn-primary">Subscribe</button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="footer-bottom py-3 border-top">
        <Container>
          <Row className="align-items-center">
            <Col md={4} className="text-center text-md-start mb-3 mb-md-0">
              <div className="copyright text-muted">
                © 2025 HappyGiftKart. All Rights Reserved.
              </div>
            </Col>
            <Col md={4} className="text-center mb-3 mb-md-0">
              <div className="made-with-love">
                Made with <HeartIcon /> in India
              </div>
            </Col>
            <Col md={4} className="text-center text-md-end">
              <div className="payment-methods">
                <span className="me-2">VISA</span>
                <span className="me-2">Mastercard</span>
                <span className="me-2">RuPay</span>
                <span className="me-2">UPI</span>
                <span>Paytm</span>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
};

const HeartIcon = () => <span style={{ color: '#F80A4A' }}>❤</span>;

export default Footer;
