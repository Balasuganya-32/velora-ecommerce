import React, { useState, useEffect } from 'react';
import { AppContext } from './AppContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * AppProvider wraps the application to supply global states.
 */
export const AppProvider = ({ children }) => {
  const [cart, setCart] = useLocalStorage('velora_cart', []);
  const [wishlist, setWishlist] = useLocalStorage('velora_wishlist', []);
  const [orders, setOrders] = useLocalStorage('velora_orders', []);
  const [theme, setTheme] = useLocalStorage('velora_theme', 'light');
  const [user, setUser] = useLocalStorage('velora_user', {
    name: 'Balasuganya',
    email: 'rockwellaec@gmail.com',
    phone: '+1 (555) 019-2834',
    address: '123 Elegance Blvd, Design District, NY 10001',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  });

  // Dynamically calculate counts
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Cart operations
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity = Math.min(10, newCart[existingItemIndex].quantity + quantity);
        return newCart;
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, Math.min(10, quantity)) } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const addToWishlist = (product) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.some((item) => item.id === product.id)) {
        return prevWishlist;
      }
      return [...prevWishlist, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== productId));
  };

  const moveToCart = (product) => {
    removeFromWishlist(product.id);
    addToCart(product, 1);
  };

  const moveToWishlist = (product) => {
    removeFromCart(product.id);
    addToWishlist(product);
  };

  // Order operations
  const placeOrder = (orderItems, totals) => {
    const newOrder = {
      id: `VEL-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      items: orderItems,
      totals: totals,
      status: 'Processing'
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        wishlistCount,
        addToWishlist,
        removeFromWishlist,
        moveToCart,
        moveToWishlist,
        orders,
        placeOrder,
        user,
        setUser,
        theme,
        toggleTheme
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
