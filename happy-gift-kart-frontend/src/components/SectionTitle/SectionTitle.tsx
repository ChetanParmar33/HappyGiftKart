import React from 'react';
import { Link } from 'react-router-dom';
import './SectionTitle.css';

interface SectionTitleProps {
  title: string;
  viewAllLink?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, viewAllLink }) => {
  return (
    <div className="section-title-container">
      <h2 className="section-title">{title}</h2>
      {viewAllLink && (
        <Link to={viewAllLink} className="view-all-link">
          View all
        </Link>
      )}
    </div>
  );
};

export default SectionTitle;
