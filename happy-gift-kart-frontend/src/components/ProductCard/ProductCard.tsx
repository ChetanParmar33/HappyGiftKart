import React from 'react';
import { Heart, Star } from 'lucide-react';
import './ProductCard.css';

interface ProductCardProps {
  title: string;
  image: string;
  rating: number;
  price: number;
  oldPrice: number;
  discount: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  title, image, rating, price, oldPrice, discount
}) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={title} className="product-image" />
        <div className="discount-badge">{discount}</div>
        <div className="rating-badge">
          <Star size={12} fill="#F5A623" color="#F5A623" /> {rating}
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <div className="price-row">
          <span className="current-price">₹{price}</span>
          <span className="old-price">₹{oldPrice}</span>
          <span className="discount-text">{discount}</span>
        </div>
        <div className="product-actions">
          <button className="wishlist-btn">
            <Heart size={20} color="#F80A4A" />
          </button>
          <button className="add-to-cart-btn">Add to cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
