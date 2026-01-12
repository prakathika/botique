import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('nilatrends_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('nilatrends_wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('nilatrends_cart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('nilatrends_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product, size, quantity = 1) => {
    const existingItem = cart.find(item => item.name === product.name && item.size === size);
    if (existingItem) {
      setCart(cart.map(item => 
        item.name === product.name && item.size === size 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, size, quantity }]);
    }
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  const addToWishlist = (product) => {
    if (!wishlist.find(item => item.name === product.name)) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (productName) => {
    setWishlist(wishlist.filter(item => item.name !== productName));
  };

  const isInWishlist = (productName) => {
    return wishlist.some(item => item.name === productName);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.price.replace(/,/g, ''));
      return total + (price * item.quantity);
    }, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      getCartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};
