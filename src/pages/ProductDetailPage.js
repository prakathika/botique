import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { category, productId } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [showPopup, setShowPopup] = useState(false);

  // Product data based on category
  const productData = {
    saree: [
      { name: 'Banarasi Silk Saree', price: '4,999', image: '/images/saree/s1.jpg' },
      { name: 'Kanjivaram Saree', price: '3,499', image: '/images/saree/s2.jpg' },
      { name: 'Chanderi Silk Saree', price: '3,299', image: '/images/saree/s3.jpg' },
      { name: 'Mysore Silk Saree', price: '2,999', image: '/images/saree/s4.jpg' },
      { name: 'Patola Saree', price: '4,299', image: '/images/saree/s5.jpg' },
      { name: 'Tussar Silk Saree', price: '4,599', image: '/images/saree/s6.jpg' },
      { name: 'Georgette Saree', price: '2,499', image: '/images/saree/s7.jpg' },
      { name: 'Chiffon Saree', price: '1,999', image: '/images/saree/s8.jpg' },
      { name: 'Cotton Saree', price: '1,499', image: '/images/saree/s9.jpg' },
      { name: 'Linen Saree', price: '2,299', image: '/images/saree/s10.jpg' },
      { name: 'Bhagalpuri Silk Saree', price: '3,799', image: '/images/saree/s11.jpg' },
      { name: 'Paithani Saree', price: '4,999', image: '/images/saree/s12.jpg' },
      { name: 'Bandhani Saree', price: '2,999', image: '/images/saree/s13.jpg' },
      { name: 'Kalamkari Saree', price: '3,499', image: '/images/saree/s14.jpg' },
      { name: 'Pochampally Saree', price: '4,199', image: '/images/saree/s15.jpg' },
      { name: 'Maheshwari Saree', price: '2,799', image: '/images/saree/s16.jpg' },
      { name: 'Sambalpuri Saree', price: '3,999', image: '/images/saree/s17.jpg' },
      { name: 'Tant Saree', price: '1,799', image: '/images/saree/s18.jpg' },
      { name: 'Bomkai Saree', price: '4,499', image: '/images/saree/s19.jpg' },
      { name: 'Gadwal Saree', price: '3,899', image: '/images/saree/s20.jpg' },
      { name: 'Uppada Saree', price: '4,499', image: '/images/saree/s21.jpg' },
      { name: 'Nauvari Saree', price: '3,499', image: '/images/saree/s23.jpg' },
      { name: 'Kasavu Saree', price: '3,199', image: '/images/saree/s24.jpg' },
      { name: 'Kota Doria Saree', price: '2,599', image: '/images/saree/s244.jpg' },
      { name: 'Muga Silk Saree', price: '4,999', image: '/images/saree/s25.jpg' },
      { name: 'Organza Saree', price: '4,299', image: '/images/saree/s26.jpg' },
      { name: 'Net Saree', price: '3,599', image: '/images/saree/s27.jpg' },
      { name: 'Crepe Saree', price: '2,199', image: '/images/saree/s28.jpg' },
      { name: 'Satin Saree', price: '2,899', image: '/images/saree/s29.jpg' },
      { name: 'Velvet Saree', price: '3,199', image: '/images/saree/s30.jpg' },
    ],
    lengha: [
      { name: 'Bridal Lehenga Red', price: '2,999', image: '/images/lengha/len1.jpg' },
      { name: 'Designer Lehenga', price: '1,849', image: '/images/lengha/l.jpg' },
      { name: 'Party Wear Lehenga', price: '1,299', image: '/images/lengha/l0.jpg' },
      { name: 'Silk Lehenga', price: '1,599', image: '/images/lengha/l1.jpg' },
      { name: 'Velvet Lehenga', price: '2,299', image: '/images/lengha/l2.jpg' },
      { name: 'Georgette Lehenga', price: '1,999', image: '/images/lengha/l20.jpg' },
      { name: 'Net Lehenga', price: '1,149', image: '/images/lengha/l21.jpg' },
      { name: 'Banarasi Lehenga', price: '2,899', image: '/images/lengha/l23.jpg' },
      { name: 'Sequin Lehenga', price: '1,499', image: '/images/lengha/l24.jpg' },
      { name: 'Embroidered Lehenga', price: '1,999', image: '/images/lengha/l25.jpg' },
      { name: 'A-Line Lehenga', price: '1,899', image: '/images/lengha/l26.jpg' },
      { name: 'Mermaid Lehenga', price: '1,649', image: '/images/lengha/l27.jpg' },
      { name: 'Floral Lehenga', price: '1,099', image: '/images/lengha/l28.jpg' },
      { name: 'Mirror Work Lehenga', price: '2,199', image: '/images/lengha/le 2.jpg' },
      { name: 'Zari Work Lehenga', price: '2,499', image: '/images/lengha/le 3.jpg' },
      { name: 'Pastel Lehenga', price: '1,399', image: '/images/lengha/le 4.jpg' },
      { name: 'Maroon Bridal Lehenga', price: '2,999', image: '/images/lengha/le5.jpg' },
      { name: 'Green Lehenga', price: '1,199', image: '/images/lengha/le7.jpg' },
      { name: 'Blue Lehenga', price: '1,049', image: '/images/lengha/le 8.jpg' },
      { name: 'Pink Lehenga', price: '1,249', image: '/images/lengha/le9.jpg' },
      { name: 'Gold Lehenga', price: '2,799', image: '/images/lengha/le 10.jpg' },
      { name: 'Black Lehenga', price: '1,449', image: '/images/lengha/le 11.jpg' },
      { name: 'White Lehenga', price: '1,549', image: '/images/lengha/le 12.jpg' },
      { name: 'Orange Lehenga', price: '1,949', image: '/images/lengha/le 13.jpg' },
      { name: 'Yellow Lehenga', price: '1,849', image: '/images/lengha/le 14.jpg' },
      { name: 'Purple Lehenga', price: '1,349', image: '/images/lengha/le 15.jpg' },
      { name: 'Peach Lehenga', price: '1,199', image: '/images/lengha/le 16.jpg' },
      { name: 'Coral Lehenga', price: '1,099', image: '/images/lengha/122.jpg' },
      { name: 'Turquoise Lehenga', price: '1,299', image: '/images/lengha/129.jpg' },
      { name: 'Magenta Lehenga', price: '1,699', image: '/images/lengha/130.jpg' },
    ],
    kurti: [
      { name: 'Cotton Kurti', price: '899', image: '/images/kurti/k1.jpg' },
      { name: 'Silk Kurti', price: '1,499', image: '/images/kurti/k2.jpg' },
      { name: 'Anarkali Kurti', price: '1,999', image: '/images/kurti/k3.jpg' },
      { name: 'Straight Kurti', price: '799', image: '/images/kurti/k4.jpg' },
      { name: 'A-Line Kurti', price: '999', image: '/images/kurti/k5.jpg' },
      { name: 'Embroidered Kurti', price: '1,299', image: '/images/kurti/k6.jpg' },
      { name: 'Printed Kurti', price: '699', image: '/images/kurti/k7.jpg' },
      { name: 'Rayon Kurti', price: '599', image: '/images/kurti/k8.jpg' },
      { name: 'Georgette Kurti', price: '1,199', image: '/images/kurti/k9.jpg' },
      { name: 'Chikankari Kurti', price: '1,799', image: '/images/kurti/k10.jpg' },
      { name: 'Block Print Kurti', price: '899', image: '/images/kurti/k11.jpg' },
      { name: 'Bandhani Kurti', price: '999', image: '/images/kurti/k12.jpg' },
      { name: 'Kalamkari Kurti', price: '1,099', image: '/images/kurti/k13.jpg' },
      { name: 'Ikat Kurti', price: '1,399', image: '/images/kurti/k14.jpg' },
      { name: 'Kurta Set', price: '1,599', image: '/images/kurti/k15.jpg' },
      { name: 'Party Wear Kurti', price: '2,499', image: '/images/kurti/k16.jpg' },
      { name: 'Casual Kurti', price: '499', image: '/images/kurti/k17.jpg' },
      { name: 'Office Wear Kurti', price: '799', image: '/images/kurti/k18.jpg' },
      { name: 'Festive Kurti', price: '1,899', image: '/images/kurti/k19.jpg' },
      { name: 'Designer Kurti', price: '2,999', image: '/images/kurti/k20.jpg' },
    ],
    croptops: [
      { name: 'Floral Crop Top', price: '599', image: '/images/croptops/c1.jpg' },
      { name: 'Embroidered Crop Top', price: '899', image: '/images/croptops/c2.jpg' },
      { name: 'Sequin Crop Top', price: '999', image: '/images/croptops/c3.jpg' },
      { name: 'Cotton Crop Top', price: '499', image: '/images/croptops/c4.jpg' },
      { name: 'Silk Crop Top', price: '950', image: '/images/croptops/c5.jpg' },
      { name: 'Off-Shoulder Crop Top', price: '699', image: '/images/croptops/c6.jpg' },
      { name: 'Puff Sleeve Crop Top', price: '799', image: '/images/croptops/c7.jpg' },
      { name: 'Tie-Front Crop Top', price: '550', image: '/images/croptops/c8.jpg' },
      { name: 'Halter Crop Top', price: '649', image: '/images/croptops/c9.jpg' },
      { name: 'Backless Crop Top', price: '749', image: '/images/croptops/c10.jpg' },
      { name: 'Lace Crop Top', price: '850', image: '/images/croptops/c11.jpg' },
      { name: 'Velvet Crop Top', price: '999', image: '/images/croptops/c12.jpg' },
      { name: 'Denim Crop Top', price: '799', image: '/images/croptops/c13.jpg' },
      { name: 'Ruffle Crop Top', price: '650', image: '/images/croptops/c14.jpg' },
      { name: 'Wrap Crop Top', price: '599', image: '/images/croptops/c15.jpg' },
      { name: 'Strappy Crop Top', price: '499', image: '/images/croptops/c16.jpg' },
      { name: 'Bustier Crop Top', price: '899', image: '/images/croptops/c17.jpg' },
      { name: 'Tube Crop Top', price: '450', image: '/images/croptops/c18.jpg' },
      { name: 'Long Sleeve Crop Top', price: '599', image: '/images/croptops/c19.jpg' },
      { name: 'Cropped Blouse', price: '749', image: '/images/croptops/c20.jpg' },
    ]
  };

  const products = productData[category] || [];
  const product = products[parseInt(productId)] || products[0];

  if (!product) {
    return <div className="product-detail-page">Product not found</div>;
  }

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['#000000', '#8B4513', '#FFD700', '#FF6B00', '#FF0000'];

  const inWishlist = isInWishlist(product.name);

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.name);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const originalPrice = Math.round(parseFloat(product.price.replace(/,/g, '')) * 1.34);

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <Link to={`/${category}`} className="back-link">← Back to {category}</Link>
        
        <div className="product-detail-content">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-detail-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-actions-icons">
                <button 
                  className={`wishlist-icon ${inWishlist ? 'active' : ''}`}
                  onClick={handleWishlistToggle}
                >
                  {inWishlist ? '★' : '☆'}
                </button>
                <button className="share-icon">⤴</button>
              </div>
            </div>
            
            <div className="product-rating">
              <span className="stars">★★★★★</span>
              <span className="reviews">8 reviews</span>
            </div>
            
            <div className="product-price-section">
              <span className="current-price">₹ {product.price}</span>
              <span className="original-price">₹ {originalPrice.toLocaleString()}</span>
              <span className="discount-badge">SAVE 34%</span>
            </div>
            <p className="tax-info">Tax included.</p>
            
            <div className="size-chart-link">
              <span>📏</span> Size Chart
            </div>
            
            <div className="size-section">
              <p className="section-label">Size: <strong>{selectedSize}</strong></p>
              <div className="size-options">
                {sizes.map(size => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="color-section">
              <p className="section-label">Color: <strong>Black</strong></p>
              <div className="color-options">
                {colors.map((color, index) => (
                  <button
                    key={index}
                    className={`color-btn ${index === 0 ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            
            <div className="quantity-section">
              <p className="section-label">Quantity</p>
              <div className="quantity-controls">
                <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button className="add-to-bag-btn" onClick={handleAddToCart}>
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-message">
            ✓ Added to cart successfully!
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
