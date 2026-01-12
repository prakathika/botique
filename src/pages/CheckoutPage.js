import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const { cart, removeFromCart, clearCart, getCartTotal } = useCart();
  const navigate = useNavigate();
  const [showThankYou, setShowThankYou] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert('Please fill all required fields');
      return;
    }

    // Create order message for WhatsApp
    const orderItems = cart.map(item => 
      `• ${item.name} (Size: ${item.size}) x${item.quantity} - ₹${item.price}`
    ).join('\n');

    const message = `🛍️ *New Order from Nila Trends*\n\n` +
      `*Customer Details:*\n` +
      `Name: ${customerInfo.name}\n` +
      `Phone: ${customerInfo.phone}\n` +
      `Address: ${customerInfo.address}, ${customerInfo.city} - ${customerInfo.pincode}\n\n` +
      `*Order Items:*\n${orderItems}\n\n` +
      `*Total Amount: ₹${getCartTotal().toLocaleString()}*`;

    // Open WhatsApp with the message
    const phoneNumber = '917538830965';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Show thank you popup
    setShowThankYou(true);
    
    // Clear cart after 3 seconds and redirect
    setTimeout(() => {
      clearCart();
      setShowThankYou(false);
      navigate('/');
    }, 4000);
  };

  if (cart.length === 0 && !showThankYou) {
    return (
      <div className="checkout-page">
        <div className="checkout-container">
          <h1>Your Cart is Empty</h1>
          <p>Add some products to your cart to checkout.</p>
          <Link to="/" className="continue-shopping-btn">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Checkout</h1>
        
        <div className="checkout-content">
          <div className="cart-items-section">
            <h2>Your Cart ({cart.length} items)</h2>
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p className="item-price">₹ {item.price}</p>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(index)}>×</button>
              </div>
            ))}
            
            <div className="cart-total">
              <span>Total:</span>
              <span className="total-amount">₹ {getCartTotal().toLocaleString()}</span>
            </div>
          </div>
          
          <div className="customer-info-section">
            <h2>Delivery Information</h2>
            <form>
              <div className="form-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  value={customerInfo.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={customerInfo.phone}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Address *</label>
                <textarea 
                  name="address" 
                  value={customerInfo.address}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input 
                    type="text" 
                    name="city" 
                    value={customerInfo.city}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Pincode</label>
                  <input 
                    type="text" 
                    name="pincode" 
                    value={customerInfo.pincode}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              
              <button type="button" className="place-order-btn" onClick={handlePlaceOrder}>
                Place Order via WhatsApp
              </button>
              
              <p className="whatsapp-note">
                📱 Your order will be sent to our WhatsApp: <strong>75388 30965</strong>
              </p>
            </form>
          </div>
        </div>
      </div>
      
      {showThankYou && (
        <div className="thank-you-overlay">
          <div className="thank-you-popup">
            <div className="thank-you-icon">✓</div>
            <h2>Thank You for Your Order!</h2>
            <p>Your order has been placed successfully.</p>
            <p>We will contact you shortly on your phone number.</p>
            <p className="contact-info">For any queries, call: <strong>75388 30965</strong></p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
