import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCircle.css';

interface CategoryCircleProps {
  name: string;
  image: string;
}

const CategoryCircle: React.FC<CategoryCircleProps> = ({ name, image }) => {
  return (
    <Link to="#" className="category-circle-wrapper">
      <div className="category-circle">
        <img src={image} alt={name} />
      </div>
      <span className="category-name">{name}</span>
    </Link>
  );
};

export default CategoryCircle;
