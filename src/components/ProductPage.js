import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductPage.css';

const ProductPage = ({ title, products, category }) => {
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useCart();

  const handleProductClick = (index) => {
    navigate(`/product/${category}/${index}`);
  };

  const handleWishlistToggle = (e, product) => {
    e.stopPropagation();
    if (isInWishlist(product.name)) {
      removeFromWishlist(product.name);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="product-page">
      <div className="product-page-header">
        <Link to="/" className="back-btn">← Back to Home</Link>
        <h1>{title}</h1>
        <p>{products.length} Products</p>
      </div>
      <div className="products-grid">
        {products.map((product, index) => (
          <div key={index} className="product-card" onClick={() => handleProductClick(index)}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <button 
                className={`wishlist-btn ${isInWishlist(product.name) ? 'active' : ''}`}
                onClick={(e) => handleWishlistToggle(e, product)}
              >
                {isInWishlist(product.name) ? '★' : '☆'}
              </button>
              <div className="product-overlay">
                <button className="quick-view-btn">View Details</button>
              </div>
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">₹{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
