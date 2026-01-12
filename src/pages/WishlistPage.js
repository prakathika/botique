import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './WishlistPage.css';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product, 'M', 1);
    removeFromWishlist(product.name);
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="wishlist-container">
          <h1>Your Wishlist</h1>
          <div className="empty-wishlist">
            <span className="empty-icon">☆</span>
            <p>Your wishlist is empty</p>
            <p className="sub-text">Add items you love to your wishlist. Review them anytime and easily move them to the cart.</p>
            <Link to="/" className="continue-btn">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <h1>Your Wishlist ({wishlist.length} items)</h1>
        
        <div className="wishlist-grid">
          {wishlist.map((product, index) => (
            <div key={index} className="wishlist-card">
              <button 
                className="remove-wishlist-btn"
                onClick={() => removeFromWishlist(product.name)}
              >
                ×
              </button>
              <div className="wishlist-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="wishlist-info">
                <h3>{product.name}</h3>
                <p className="wishlist-price">₹ {product.price}</p>
                <button 
                  className="move-to-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
