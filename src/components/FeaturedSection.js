import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './FeaturedSection.css';

const FeaturedSection = () => {
  const { addToCart, addToWishlist, isInWishlist } = useCart();
  const [selectedSize, setSelectedSize] = useState({});
  const [selectedColor, setSelectedColor] = useState({});
  const [quantity, setQuantity] = useState({});
  const [showProductPopup, setShowProductPopup] = useState(null);

  const products = [
    { 
      name: 'Summer Special Khadi Cotton Saree', 
      price: '1,530.00', 
      originalPrice: '2,299.00',
      image: '/images/highlights/h1.jpg',
      colors: ['#8B4513', '#2F4F4F', '#8B0000', '#FF6347', '#FFD700'],
      reviews: 12
    },
    { 
      name: 'Premium Luxe Handwork Saree', 
      price: '2,450.00', 
      originalPrice: '3,699.00',
      image: '/images/highlights/h2.jpg',
      colors: ['#000000', '#4B0082', '#800020', '#FF4500', '#228B22'],
      reviews: 8
    },
    { 
      name: 'Khadi Cotton Saree Collection', 
      price: '1,499.00', 
      originalPrice: '2,199.00',
      image: '/images/highlights/h3.jpg',
      colors: ['#CD853F', '#708090', '#B22222', '#FF8C00', '#9ACD32'],
      reviews: 15
    },
    { 
      name: 'Embroidery Stitched Saree', 
      price: '1,499.00', 
      originalPrice: '2,499.00',
      image: '/images/highlights/h4.jpg',
      colors: ['#000000', '#8B008B', '#DC143C', '#FF6347', '#32CD32'],
      reviews: 10
    },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colorNames = {
    '#8B4513': 'Brown', '#2F4F4F': 'Dark Gray', '#8B0000': 'Maroon', '#FF6347': 'Orange', '#FFD700': 'Gold',
    '#000000': 'Black', '#4B0082': 'Indigo', '#800020': 'Burgundy', '#FF4500': 'Red Orange', '#228B22': 'Green',
    '#CD853F': 'Peru', '#708090': 'Slate', '#B22222': 'Fire Brick', '#FF8C00': 'Dark Orange', '#9ACD32': 'Yellow Green',
    '#8B008B': 'Purple', '#DC143C': 'Crimson', '#32CD32': 'Lime Green'
  };

  const handleAddToCart = (product, index) => {
    const size = selectedSize[index] || 'M';
    const qty = quantity[index] || 1;
    for (let i = 0; i < qty; i++) {
      addToCart(product, size, 1);
    }
    setShowProductPopup(null);
    alert(`${product.name} (Size: ${size}, Qty: ${qty}) added to cart!`);
  };

  const handleWishlist = (product, e) => {
    e.stopPropagation();
    addToWishlist(product);
  };

  const calculateDiscount = (price, originalPrice) => {
    const current = parseFloat(price.replace(/,/g, ''));
    const original = parseFloat(originalPrice.replace(/,/g, ''));
    return Math.round(((original - current) / original) * 100);
  };

  return (
    <section className="featured-section">
      <div className="featured-top-border"></div>
      <div className="featured-container">
        <h2 className="featured-title">Best Seller <span className="flower-icon">✿</span></h2>
        
        <div className="featured-grid">
          {products.map((product, index) => (
            <div key={index} className={`featured-card ${index % 2 === 1 ? 'tilt-right' : 'tilt-left'}`}>
              <div className="featured-image" onClick={() => setShowProductPopup(index)}>
                <img src={product.image} alt={product.name} />
                <button 
                  className={`wishlist-btn ${isInWishlist(product.name) ? 'active' : ''}`}
                  onClick={(e) => handleWishlist(product, e)}
                >
                  ★
                </button>
                <div className="quick-view-overlay">
                  <span>Quick View</span>
                </div>
              </div>
              <div className="featured-info">
                <h3 className="featured-name">{product.name}</h3>
                <div className="featured-price-row">
                  <span className="featured-price">₹ {product.price}</span>
                  <span className="featured-original-price">₹ {product.originalPrice}</span>
                  <span className="featured-discount">SAVE {calculateDiscount(product.price, product.originalPrice)}%</span>
                </div>
                <button 
                  className="add-cart-btn"
                  onClick={() => setShowProductPopup(index)}
                >
                  ADD TO BAG
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Popup */}
      {showProductPopup !== null && (
        <div className="product-popup-overlay" onClick={() => setShowProductPopup(null)}>
          <div className="product-popup" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setShowProductPopup(null)}>×</button>
            
            <div className="popup-content">
              <div className="popup-image">
                <img src={products[showProductPopup].image} alt={products[showProductPopup].name} />
              </div>
              
              <div className="popup-details">
                <h2 className="popup-title">{products[showProductPopup].name}</h2>
                
                <div className="popup-reviews">
                  <span className="stars">★★★★★</span>
                  <span className="review-count">{products[showProductPopup].reviews} reviews</span>
                </div>
                
                <div className="popup-price-section">
                  <span className="popup-price">₹ {products[showProductPopup].price}</span>
                  <span className="popup-original-price">₹ {products[showProductPopup].originalPrice}</span>
                  <span className="popup-discount">SAVE {calculateDiscount(products[showProductPopup].price, products[showProductPopup].originalPrice)}%</span>
                </div>
                <p className="tax-info">Tax included.</p>
                
                <div className="size-chart-link">
                  <span>📏</span> Size Chart
                </div>
                
                <div className="size-section">
                  <p className="section-label">Size: <span className="selected-value">{selectedSize[showProductPopup] || 'Select'}</span></p>
                  <div className="size-options">
                    {sizes.map(size => (
                      <button
                        key={size}
                        className={`size-btn ${selectedSize[showProductPopup] === size ? 'selected' : ''}`}
                        onClick={() => setSelectedSize({...selectedSize, [showProductPopup]: size})}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="color-section">
                  <p className="section-label">Color: <span className="selected-value">{colorNames[selectedColor[showProductPopup]] || 'Select'}</span></p>
                  <div className="color-options">
                    {products[showProductPopup].colors.map((color, idx) => (
                      <button
                        key={idx}
                        className={`color-btn ${selectedColor[showProductPopup] === color ? 'selected' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setSelectedColor({...selectedColor, [showProductPopup]: color})}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="quantity-section">
                  <p className="section-label">Quantity</p>
                  <div className="quantity-controls">
                    <button 
                      className="qty-btn"
                      onClick={() => setQuantity({...quantity, [showProductPopup]: Math.max(1, (quantity[showProductPopup] || 1) - 1)})}
                    >
                      −
                    </button>
                    <span className="qty-value">{quantity[showProductPopup] || 1}</span>
                    <button 
                      className="qty-btn"
                      onClick={() => setQuantity({...quantity, [showProductPopup]: (quantity[showProductPopup] || 1) + 1})}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <button 
                  className="popup-add-btn"
                  onClick={() => handleAddToCart(products[showProductPopup], showProductPopup)}
                >
                  ADD TO BAG
                </button>
                
                <button 
                  className={`popup-wishlist-btn ${isInWishlist(products[showProductPopup].name) ? 'active' : ''}`}
                  onClick={(e) => handleWishlist(products[showProductPopup], e)}
                >
                  {isInWishlist(products[showProductPopup].name) ? '★ Added to Wishlist' : '☆ Add to Wishlist'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedSection;
