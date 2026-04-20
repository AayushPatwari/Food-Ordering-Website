import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Load cart from localStorage
const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Error loading cart from storage:', error);
    return [];
  }
};

// Save cart to localStorage
const saveCartToStorage = (cartItems) => {
  try {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(loadCartFromStorage);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [restaurantName, setRestaurantName] = useState('');

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    saveCartToStorage(cartItems);
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prevItems) => {
      console.log('Adding to cart - Current items:', prevItems.length);
      console.log('New item:', item);
      const existingItem = prevItems.find(
        (cartItem) => cartItem.id === item.id
      );

      let newItems;
      if (existingItem) {
        newItems = prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem
        );
      } else {
        newItems = [...prevItems, { ...item, quantity: item.quantity || 1 }];
      }
      console.log('Updated cart items:', newItems.length);
      return newItems;
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== itemId)
    );
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const setRestaurant = (name) => {
    setRestaurantName(name);
  };

  const toggleCart = () => {
    console.log('Toggle cart called, current state:', isCartOpen);
    setIsCartOpen((prev) => {
      console.log('Setting cart open to:', !prev);
      return !prev;
    });
  };

  // Memoize the context value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice: () => {
      return cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );
    },
    getTotalItems: () => {
      return cartItems.reduce((total, item) => total + item.quantity, 0);
    },
    isCartOpen,
    toggleCart,
    setIsCartOpen,
    restaurantName,
    setRestaurant,
  }), [cartItems, isCartOpen, restaurantName]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

