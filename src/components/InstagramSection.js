import React from 'react';
import './InstagramSection.css';

const InstagramSection = () => {
  return (
    <section className="instagram-section" id="about">
      <div className="instagram-container">
        <div className="scanner-side">
          <div className="scanner-wrapper">
            <div className="scanner-glow"></div>
            <div className="scanner-frame">
              <div className="corner top-left"></div>
              <div className="corner top-right"></div>
              <div className="corner bottom-left"></div>
              <div className="corner bottom-right"></div>
              <img 
                src="/images/instagram-qr.jpeg" 
                alt="Scan to follow @nilatrends7 on Instagram" 
                className="qr-code"
              />
            </div>
            <p className="scan-text">
              <span className="scan-icon">📱</span> Scan to Follow Us
            </p>
            <a href="https://instagram.com/nilatrends7" target="_blank" rel="noopener noreferrer" className="insta-link">
              @nilatrends7
            </a>
          </div>
        </div>
        
        <div className="content-side">
          <div className="content-wrapper">
            <span className="section-tag">About Us</span>
            <h2 className="section-title">Welcome to <span className="highlight">Nila Trends</span></h2>
            
            <p className="about-text">
              At <strong>Nila Trends</strong>, we believe every woman deserves to feel beautiful, 
              confident, and comfortable in what she wears. We curate the finest collection of 
              traditional and contemporary Indian wear — from elegant sarees to stunning lehengas, 
              trendy kurtis to stylish crop tops.
            </p>
            
            <p className="about-text">
              Our mission is to bring you the latest fashion trends at affordable prices, 
              without compromising on quality. Each piece is carefully selected to ensure 
              you look your absolute best for every occasion.
            </p>
            
            <div className="instagram-cta">
              <div className="insta-icon-wrapper">
                <svg className="insta-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div className="insta-text">
                <h3>Follow Us on Instagram</h3>
                <p>@nilatrends7 - For More Updates!</p>
              </div>
            </div>
            
            <p className="follow-message">
              🌟 Follow us for <strong>latest arrivals</strong>, <strong>exclusive offers</strong>, 
              <strong>styling tips</strong> & <strong>behind-the-scenes</strong> content!
            </p>
            
            <div className="social-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
              <div className="stat">
                <span className="stat-number">800+</span>
                <span className="stat-label">Products</span>
              </div>
              <div className="stat">
                <span className="stat-number">5★</span>
                <span className="stat-label">Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
