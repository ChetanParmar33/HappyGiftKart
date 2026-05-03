import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ProductCard from '../../components/ProductCard/ProductCard';
import CategoryCircle from '../../components/CategoryCircle/CategoryCircle';
import { categories, bestsellers, giftVault, newArrivals } from '../../constants/homeData';
import { Mail, ShieldCheck, Truck, CreditCard, Edit3, Zap } from 'lucide-react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <Container className="home-container">
      {/* Hero Banner */}
      <section className="hero-banner">
        <Row className="align-items-center">
          <Col lg={6} md={12} className="hero-content">
            <div className="pill">Personalized with Love ❤️</div>
            <h1 className="hero-title">Turn Memories Into Beautiful Gifts</h1>
            <p className="hero-subtitle">
              Custom photo frames, unique gifts & more to celebrate every special moment.
            </p>
            <button className="shop-now-btn">Shop Now {'>'}</button>
          </Col>
          <Col lg={6} md={12} className="hero-visual">
            <div className="hero-placeholder-image">
              <div className="hero-image-stack">
                <img src="https://placehold.co/400x300/FFE8EE/F80A4A?text=Photo+Frame" alt="Frame" className="frame-img" />
                <img src="https://placehold.co/300x300/F80A4A/FFF?text=Gift+Box" alt="Gift" className="gift-img" />
              </div>
            </div>
          </Col>
        </Row>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="categories-scroll">
          {categories.map((cat) => (
            <CategoryCircle key={cat.id} name={cat.name} image={cat.image} />
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="product-section">
        <SectionTitle title="Bestsellers" viewAllLink="#" />
        <Row className="product-grid-row">
          {bestsellers.map((prod) => (
            <Col key={prod.id} lg={3} md={6} sm={12} className="mb-4">
              <ProductCard {...prod} />
            </Col>
          ))}
        </Row>
      </section>

      {/* Gift Vault */}
      <section className="product-section">
        <SectionTitle title="Gift Vault" viewAllLink="#" />
        <Row className="product-grid-row">
          {giftVault.map((prod) => (
            <Col key={prod.id} lg={3} md={6} sm={12} className="mb-4">
              <ProductCard {...prod} />
            </Col>
          ))}
        </Row>
      </section>

      {/* Promotional Tiles */}
      <section className="promo-section">
        <Row className="g-4">
          <Col lg={3} md={6}>
            <div className="promo-tile" style={{ background: 'linear-gradient(to right, #FFF0F5, #FFE4E1)' }}>
              <h3>SHOP UNDER</h3>
              <h2>₹599</h2>
            </div>
          </Col>
          <Col lg={3} md={6}>
            <div className="promo-tile" style={{ background: 'linear-gradient(to right, #FFF5E6, #FFEBCD)' }}>
              <h3>SHOP UNDER</h3>
              <h2>₹999</h2>
            </div>
          </Col>
          <Col lg={3} md={6}>
            <div className="promo-tile" style={{ background: 'linear-gradient(to right, #F0F8FF, #E6E6FA)' }}>
              <h3>SHOP UNDER</h3>
              <h2>₹1599</h2>
            </div>
          </Col>
          <Col lg={3} md={6}>
            <div className="promo-tile promo-luxe" style={{ background: 'linear-gradient(to right, #D80032, #8B0000)', color: 'white' }}>
              <h3>SHOP</h3>
              <h2>LUXE</h2>
              <p>Premium Picks</p>
            </div>
          </Col>
        </Row>
      </section>

      {/* New Arrivals */}
      <section className="product-section">
        <SectionTitle title="New Arrivals" viewAllLink="#" />
        <Row className="product-grid-row">
          {newArrivals.map((prod) => (
            <Col key={prod.id} lg={3} md={6} sm={12} className="mb-4">
              <ProductCard {...prod} />
            </Col>
          ))}
        </Row>
      </section>

      {/* Newsletter Strip */}
      <section className="newsletter-strip">
        <Row className="align-items-center g-0">
          <Col lg={7} md={12}>
            <div className="newsletter-strip-left">
              <Mail size={40} color="#F80A4A" className="newsletter-icon" />
              <div>
                <h3>Join the HappyGiftKart Family!</h3>
                <p>Get exclusive offers, new arrivals & gifting ideas straight to your inbox.</p>
              </div>
            </div>
          </Col>
          <Col lg={5} md={12}>
            <div className="newsletter-strip-right mt-3 mt-lg-0">
              <input type="email" placeholder="Enter your email address" />
              <button>Subscribe</button>
            </div>
          </Col>
        </Row>
      </section>

      {/* Featured In */}
      <section className="featured-section">
        <Row className="align-items-center g-0">
          <Col md={2}>
            <h4>Featured In</h4>
          </Col>
          <Col md={10}>
            <div className="featured-logos">
              <span>Better Homes</span>
              <span>FEMINA</span>
              <span>GRAZIA</span>
              <span>INDIA TODAY</span>
              <span>The Economic Times</span>
              <span>YOURSTORY</span>
            </div>
          </Col>
        </Row>
      </section>

      {/* Why Shop From Us */}
      <section className="features-section">
        <h3>Why Shop From Us?</h3>
        <Row className="features-grid-row g-4">
          <Col lg={2} md={4} sm={6} className="feature-item-col">
            <div className="feature-item">
              <div className="feature-icon"><ShieldCheck size={32} /></div>
              <p>Authentic &<br/>Quality Products</p>
            </div>
          </Col>
          <Col lg={2} md={4} sm={6} className="feature-item-col">
            <div className="feature-item">
              <div className="feature-icon"><Truck size={32} /></div>
              <p>Free Shipping<br/>on Orders Above ₹499</p>
            </div>
          </Col>
          <Col lg={2} md={4} sm={6} className="feature-item-col">
            <div className="feature-item">
              <div className="feature-icon"><CreditCard size={32} /></div>
              <p>Secure Payments<br/>100% Safe & Secure</p>
            </div>
          </Col>
          <Col lg={2} md={4} sm={6} className="feature-item-col">
            <div className="feature-item">
              <div className="feature-icon"><Edit3 size={32} /></div>
              <p>Easy Customization<br/>Made Just for You</p>
            </div>
          </Col>
          <Col lg={2} md={4} sm={6} className="feature-item-col">
            <div className="feature-item">
              <div className="feature-icon"><Zap size={32} /></div>
              <p>Fast Delivery<br/>Pan India</p>
            </div>
          </Col>
        </Row>
      </section>
    </Container>
  );
};

export default Home;
