import React from 'react';
import { Link } from 'react-router-dom';
import './Categories.css';

const Categories = () => {
  const categories = [
    { 
      name: 'Saree', 
      path: '/saree',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=300&fit=crop'
    },
    { 
      name: 'Lengha', 
      path: '/lengha',
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&h=300&fit=crop'
    },
    { 
      name: 'Kurti', 
      path: '/kurti',
      image: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=300&h=300&fit=crop'
    },
    { 
      name: 'Crop Tops', 
      path: '/croptops',
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=300&h=300&fit=crop'
    },
  ];

  return (
    <section className="categories">
      <div className="categories-top-border"></div>
      <div className="categories-container">
        <div className="categories-grid">
          {categories.map((category, index) => (
            <Link to={category.path} key={index} className="category-item">
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>
              <span className="category-name">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
