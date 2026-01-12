import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPromo, setCurrentPromo] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);
  const navigate = useNavigate();
  
  const { cart, wishlist, removeFromCart } = useCart();

  const promoMessages = [
    { text: 'HI, Welcome to our ', highlight: 'NilaTrends FAMILY', suffix: ' ✨' },
    { text: '🌟 Follow our journey on Instagram: ', highlight: '@nilatrends7', suffix: '' },
    { text: '', highlight: 'NilaTrends BOUTIQUE', suffix: ' 🛍️' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promoMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [promoMessages.length]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      {/* Promo Banner */}
      <div className="promo-banner">
        <div className="promo-carousel">
          <p className="promo-text">
            {promoMessages[currentPromo].text}
            <span className="highlight">{promoMessages[currentPromo].highlight}</span>
            {promoMessages[currentPromo].suffix}
          </p>
        </div>
      </div>

      {/* Main Header */}
      <div className="header-main">
        <div className="header-container">
          <Link to="/" className="logo">
            <img src="/images/logo.jpeg" alt="Nila Trends" className="logo-img" />
            <div className="logo-text-container">
              <h1 className="logo-text">NILA TRENDS</h1>
              <span className="logo-tagline">Style, Comfort, Confidence</span>
            </div>
          </Link>
          
          <div className="header-icons">
            <button className="icon-btn" aria-label="Search" onClick={() => setShowSearch(!showSearch)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
            <button className="icon-btn" aria-label="Account">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </button>
            <Link to="/wishlist" className="icon-btn wishlist-btn" aria-label="Wishlist">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span className="badge orange">{wishlist.length}</span>
            </Link>
            <button className="icon-btn cart-btn" aria-label="Cart" onClick={() => setShowCart(!showCart)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span className="badge">{cart.length}</span>
            </button>
          </div>

          <button className="menu-toggle" onClick={toggleMenu}>
            <span className="hamburger"></span>
          </button>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
        <div className="nav-container">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/saree" className="nav-link">Saree <span className="dropdown-arrow">‹</span></Link>
            </li>
            <li className="nav-item">
              <Link to="/lengha" className="nav-link">Lengha <span className="dropdown-arrow">‹</span></Link>
            </li>
            <li className="nav-item">
              <Link to="/kurti" className="nav-link">Kurti <span className="dropdown-arrow">‹</span></Link>
            </li>
            <li className="nav-item">
              <Link to="/croptops" className="nav-link">Crop Tops <span className="dropdown-arrow">‹</span></Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Search Overlay */}
      {showSearch && (
        <div className="search-overlay">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  const query = searchQuery.toLowerCase();
                  if (query.includes('saree') || query.includes('sari')) {
                    navigate('/saree');
                  } else if (query.includes('lengha') || query.includes('lehenga')) {
                    navigate('/lengha');
                  } else if (query.includes('kurti') || query.includes('kurta')) {
                    navigate('/kurti');
                  } else if (query.includes('crop') || query.includes('top')) {
                    navigate('/croptops');
                  } else {
                    // Default: search in saree
                    navigate('/saree');
                  }
                  setShowSearch(false);
                  setSearchQuery('');
                }
              }}
              className="search-input"
              autoFocus
            />
            <button 
              className="search-btn"
              onClick={() => {
                if (searchQuery.trim()) {
                  const query = searchQuery.toLowerCase();
                  if (query.includes('saree') || query.includes('sari')) {
                    navigate('/saree');
                  } else if (query.includes('lengha') || query.includes('lehenga')) {
                    navigate('/lengha');
                  } else if (query.includes('kurti') || query.includes('kurta')) {
                    navigate('/kurti');
                  } else if (query.includes('crop') || query.includes('top')) {
                    navigate('/croptops');
                  } else {
                    navigate('/saree');
                  }
                  setShowSearch(false);
                  setSearchQuery('');
                }
              }}
            >
              Search
            </button>
            <button className="search-close" onClick={() => setShowSearch(false)}>×</button>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3>Your Cart ({cart.length})</h3>
              <button className="cart-close" onClick={() => setShowCart(false)}>×</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="cart-empty">Your cart is empty</p>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <p>{item.name}</p>
                      <span>Size: {item.size}</span>
                      <span>₹ {item.price}</span>
                    </div>
                    <button className="remove-item" onClick={() => removeFromCart(index)}>×</button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <button className="checkout-btn" onClick={() => { setShowCart(false); navigate('/checkout'); }}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
