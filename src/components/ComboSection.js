import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ComboSection.css';

const ComboSection = () => {
  const { addToCart, addToWishlist, isInWishlist } = useCart();
  const [showAll, setShowAll] = useState(false);
  const [selectedSize, setSelectedSize] = useState({});
  const [selectedColor, setSelectedColor] = useState({});
  const [quantity, setQuantity] = useState({});
  const [showProductPopup, setShowProductPopup] = useState(null);

  const combos = [
    { name: 'Trendy Crop Tops Combo', image: '/images/combo/co 1.jpg', offer: '3 AT ₹999', price: '999.00', originalPrice: '1,799.00', category: 'Crop Tops', colors: ['#000000', '#FF69B4', '#4169E1', '#FF6347', '#9ACD32'], reviews: 24 },
    { name: 'Designer Kurti Set', image: '/images/combo/co2.jpg', offer: '2 AT ₹999', price: '999.00', originalPrice: '1,599.00', category: 'Kurti', colors: ['#8B4513', '#2F4F4F', '#DC143C', '#FFD700', '#228B22'], reviews: 18 },
    { name: 'Premium Saree Collection', image: '/images/combo/co4.jpg', offer: '2 AT ₹1900', price: '1,900.00', originalPrice: '3,200.00', category: 'Sarees', colors: ['#800020', '#4B0082', '#B22222', '#FF8C00', '#006400'], reviews: 32 },
    { name: 'Bridal Lengha Combo', image: '/images/combo/co5.jpg', offer: '2 AT ₹4900', price: '4,900.00', originalPrice: '7,999.00', category: 'Lengha', colors: ['#FFD700', '#DC143C', '#8B008B', '#FF4500', '#2E8B57'], reviews: 15 },
    { name: 'Casual Combo Set', image: '/images/combo/co7.jpg', offer: '3 AT ₹1299', price: '1,299.00', originalPrice: '2,199.00', category: 'Combo Set', colors: ['#000000', '#808080', '#FF69B4', '#4169E1', '#32CD32'], reviews: 20 },
    { name: 'Festive Combo Pack', image: '/images/combo/co8.jpg', offer: '2 AT ₹1499', price: '1,499.00', originalPrice: '2,499.00', category: 'Combo Set', colors: ['#B22222', '#FFD700', '#4B0082', '#FF6347', '#228B22'], reviews: 16 },
    { name: 'Summer Special Combo', image: '/images/combo/co9.jpg', offer: '3 AT ₹1999', price: '1,999.00', originalPrice: '3,299.00', category: 'Combo Set', colors: ['#FF69B4', '#87CEEB', '#98FB98', '#FFD700', '#FFA07A'], reviews: 22 },
    { name: 'Traditional Combo', image: '/images/combo/c0 3.jpg', offer: '2 AT ₹2499', price: '2,499.00', originalPrice: '3,999.00', category: 'Combo Set', colors: ['#8B0000', '#FFD700', '#4B0082', '#228B22', '#FF4500'], reviews: 14 },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colorNames = {
    '#000000': 'Black', '#FF69B4': 'Pink', '#4169E1': 'Blue', '#FF6347': 'Orange', '#9ACD32': 'Green',
    '#8B4513': 'Brown', '#2F4F4F': 'Dark Gray', '#DC143C': 'Crimson', '#FFD700': 'Gold', '#228B22': 'Forest Green',
    '#800020': 'Burgundy', '#4B0082': 'Indigo', '#B22222': 'Fire Brick', '#FF8C00': 'Dark Orange', '#006400': 'Dark Green',
    '#8B008B': 'Purple', '#FF4500': 'Red Orange', '#2E8B57': 'Sea Green', '#808080': 'Gray', '#32CD32': 'Lime',
    '#87CEEB': 'Sky Blue', '#98FB98': 'Pale Green', '#FFA07A': 'Salmon', '#8B0000': 'Maroon'
  };

  const displayCombos = showAll ? combos : combos.slice(0, 4);

  const handleAddToCart = (combo, index) => {
    const size = selectedSize[`combo-${index}`] || 'M';
    const qty = quantity[`combo-${index}`] || 1;
    for (let i = 0; i < qty; i++) {
      addToCart(combo, size, 1);
    }
    setShowProductPopup(null);
    alert(`${combo.name} (Size: ${size}, Qty: ${qty}) added to cart!`);
  };

  const handleWishlist = (combo, e) => {
    e.stopPropagation();
    addToWishlist(combo);
  };

  const calculateDiscount = (price, originalPrice) => {
    const current = parseFloat(price.replace(/,/g, ''));
    const original = parseFloat(originalPrice.replace(/,/g, ''));
    return Math.round(((original - current) / original) * 100);
  };

  return (
    <section className="combo-section">
      <div className="combo-container">
        <h2 className="combo-title">COMBO OFFER</h2>
        <div className="combo-grid">
          {displayCombos.map((combo, index) => (
            <div key={index} className="combo-card">
              <div className="combo-image" onClick={() => setShowProductPopup(index)}>
                <img src={combo.image} alt={combo.category} />
                <button 
                  className={`combo-wishlist-btn ${isInWishlist(combo.name) ? 'active' : ''}`}
                  onClick={(e) => handleWishlist(combo, e)}
                >
                  ★
                </button>
                <div className="combo-offer-badge">{combo.offer}</div>
                <div className="quick-view-overlay">
                  <span>Quick View</span>
                </div>
              </div>
              <div className="combo-info">
                <h3 className="combo-name">{combo.name}</h3>
                <div className="combo-price-row">
                  <span className="combo-price">₹ {combo.price}</span>
                  <span className="combo-original-price">₹ {combo.originalPrice}</span>
                  <span className="combo-discount">SAVE {calculateDiscount(combo.price, combo.originalPrice)}%</span>
                </div>
                <button 
                  className="combo-add-btn"
                  onClick={() => setShowProductPopup(index)}
                >
                  ADD TO BAG
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="view-all-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show Less' : 'View all'}
        </button>
      </div>

      {/* Product Detail Popup */}
      {showProductPopup !== null && (
        <div className="product-popup-overlay" onClick={() => setShowProductPopup(null)}>
          <div className="product-popup" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setShowProductPopup(null)}>×</button>
            
            <div className="popup-content">
              <div className="popup-image">
                <img src={displayCombos[showProductPopup].image} alt={displayCombos[showProductPopup].name} />
                <div className="popup-offer-badge">{displayCombos[showProductPopup].offer}</div>
              </div>
              
              <div className="popup-details">
                <h2 className="popup-title">{displayCombos[showProductPopup].name}</h2>
                
                <div className="popup-reviews">
                  <span className="stars">★★★★★</span>
                  <span className="review-count">{displayCombos[showProductPopup].reviews} reviews</span>
                </div>
                
                <div className="popup-price-section">
                  <span className="popup-price">₹ {displayCombos[showProductPopup].price}</span>
                  <span className="popup-original-price">₹ {displayCombos[showProductPopup].originalPrice}</span>
                  <span className="popup-discount">SAVE {calculateDiscount(displayCombos[showProductPopup].price, displayCombos[showProductPopup].originalPrice)}%</span>
                </div>
                <p className="tax-info">Tax included.</p>
                
                <div className="size-chart-link">
                  <span>📏</span> Size Chart
                </div>
                
                <div className="size-section">
                  <p className="section-label">Size: <span className="selected-value">{selectedSize[`combo-${showProductPopup}`] || 'Select'}</span></p>
                  <div className="size-options">
                    {sizes.map(size => (
                      <button
                        key={size}
                        className={`size-btn ${selectedSize[`combo-${showProductPopup}`] === size ? 'selected' : ''}`}
                        onClick={() => setSelectedSize({...selectedSize, [`combo-${showProductPopup}`]: size})}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="color-section">
                  <p className="section-label">Color: <span className="selected-value">{colorNames[selectedColor[`combo-${showProductPopup}`]] || 'Select'}</span></p>
                  <div className="color-options">
                    {displayCombos[showProductPopup].colors.map((color, idx) => (
                      <button
                        key={idx}
                        className={`color-btn ${selectedColor[`combo-${showProductPopup}`] === color ? 'selected' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setSelectedColor({...selectedColor, [`combo-${showProductPopup}`]: color})}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="quantity-section">
                  <p className="section-label">Quantity</p>
                  <div className="quantity-controls">
                    <button 
                      className="qty-btn"
                      onClick={() => setQuantity({...quantity, [`combo-${showProductPopup}`]: Math.max(1, (quantity[`combo-${showProductPopup}`] || 1) - 1)})}
                    >
                      −
                    </button>
                    <span className="qty-value">{quantity[`combo-${showProductPopup}`] || 1}</span>
                    <button 
                      className="qty-btn"
                      onClick={() => setQuantity({...quantity, [`combo-${showProductPopup}`]: (quantity[`combo-${showProductPopup}`] || 1) + 1})}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <button 
                  className="popup-add-btn"
                  onClick={() => handleAddToCart(displayCombos[showProductPopup], showProductPopup)}
                >
                  ADD TO BAG
                </button>
                
                <button 
                  className={`popup-wishlist-btn ${isInWishlist(displayCombos[showProductPopup].name) ? 'active' : ''}`}
                  onClick={(e) => handleWishlist(displayCombos[showProductPopup], e)}
                >
                  {isInWishlist(displayCombos[showProductPopup].name) ? '★ Added to Wishlist' : '☆ Add to Wishlist'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ComboSection;
