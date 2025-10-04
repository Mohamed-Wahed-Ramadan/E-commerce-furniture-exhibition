import React, { useState, useEffect, useRef } from 'react';
import "./navbar.css"; 

const Navbar = () => {
  // State management
  const [currentUser, setCurrentUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // Refs for click outside detection
  const userRef = useRef(null);
  const cartRef = useRef(null);
  const settingsRef = useRef(null);

  // Load user data and cart on mount
  useEffect(() => {
    loadUserData();
    loadCartData();
    loadDarkModePreference();
  }, []);

  // Update cart count when cart changes
  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(total);
  }, [cartItems]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userRef.current && !userRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setCartDropdownOpen(false);
      }
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setSettingsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Apply dark mode to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  // Load user data
  const loadUserData = () => {
    const userData = localStorage.getItem('users');
    
    if (userData) {
      try {
        const parsedData = JSON.parse(userData);
        
        if (Array.isArray(parsedData) && parsedData.length > 0) {
          setCurrentUser(parsedData[0]);
        } else if (typeof parsedData === 'object') {
          setCurrentUser(parsedData);
        }
      } catch (err) {
        console.error('Error parsing user data:', err);
        setCurrentUser({ name: 'Guest' });
      }
    } else {
      setCurrentUser({ name: 'Guest' });
    }
  };

  // Load cart data
  const loadCartData = () => {
    const cart = JSON.parse(localStorage.getItem('shoppingCart') || '[]');
    setCartItems(cart);
  };

  // Load dark mode preference
  const loadDarkModePreference = () => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'enabled';
    setDarkMode(savedDarkMode);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode ? 'enabled' : 'disabled');
  };

  // Increase cart quantity
  const increaseQuantity = (productId) => {
    const updatedCart = cartItems.map(item =>
      item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('shoppingCart', JSON.stringify(updatedCart));
  };

  // Decrease cart quantity
  const decreaseQuantity = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    
    if (item && item.quantity > 1) {
      const updatedCart = cartItems.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      );
      setCartItems(updatedCart);
      localStorage.setItem('shoppingCart', JSON.stringify(updatedCart));
    } else {
      removeFromCart(productId);
    }
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    const updatedCart = cartItems.filter(item => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem('shoppingCart', JSON.stringify(updatedCart));
    showNotification('Item removed from cart');
  };

  // Show notification
  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  // Logout function
  const handleLogout = () => {
    if (currentUser?.name === 'Guest') {
      window.location.href = './Loginpage/Login.html';
      return;
    }

    const darkModePreference = localStorage.getItem('darkMode');
    localStorage.clear();
    
    if (darkModePreference) {
      localStorage.setItem('darkMode', darkModePreference);
    }

    setCurrentUser({ name: 'Guest' });
    setCartItems([]);
    setUserDropdownOpen(false);
    
    showNotification('Logged out successfully - Redirecting to login...');
    
    setTimeout(() => {
      window.location.href = './Loginpage/Login.html';
    }, 1500);
  };

  // Calculate cart total
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Get user display name
  const getUserDisplayName = () => {
    if (!currentUser) return 'User';
    return currentUser.username || currentUser.fullname || currentUser.name || 'User';
  };

  return (
    <>
      <nav>
        <div>
          <a href="./">
            <i className="fas fa-couch"></i>
          </a>
          <a href="./">
            <span className="logo">FurniStore</span>
          </a>
        </div>

        <div className="user" ref={userRef}>
          <input 
            type="checkbox" 
            id="user" 
            checked={userDropdownOpen}
            onChange={(e) => setUserDropdownOpen(e.target.checked)}
          />
          <label htmlFor="user" id="user-name">
            {getUserDisplayName()}
          </label>
          <div className="user-list">
            <ul>
              <li><a href="./cart">Go to Cart</a></li>
              <hr />
              <li><a href="./discount">Go to Discount</a></li>
              <hr />
              <li>
                <button id="logout" onClick={handleLogout}>
                  {currentUser?.name === 'Guest' ? 'Login' : 'Logout'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="cart" ref={cartRef}>
          <input 
            type="checkbox" 
            id="cart" 
            checked={cartDropdownOpen}
            onChange={(e) => setCartDropdownOpen(e.target.checked)}
          />
          <label htmlFor="cart">
            <i className="fas fa-cart-shopping">
              <span className="cart-item">{cartCount}</span>
            </i>
          </label>
          <div className="cart-list">
            <ul>
              {cartItems.length === 0 ? (
                <li style={{ textAlign: 'center', color: '#fff', padding: '30px 20px', fontStyle: 'italic' }}>
                  Your cart is empty
                </li>
              ) : (
                <>
                  {cartItems.map((item) => (
                    <li key={item.id} className="cart-item-details">
                      <img src={item.image_url} alt={item.name} className="cart-item-image" />
                      <div className="cart-item-info">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-price">{item.price} L.E × {item.quantity}</div>
                        <div className="cart-quantity-controls">
                          <button 
                            className="cart-quantity-btn" 
                            onClick={() => decreaseQuantity(item.id)}
                          >
                            -
                          </button>
                          <input 
                            type="number" 
                            value={item.quantity} 
                            min="1" 
                            className="cart-quantity-input" 
                            readOnly 
                          />
                          <button 
                            className="cart-quantity-btn" 
                            onClick={() => increaseQuantity(item.id)}
                          >
                            +
                          </button>
                          <button 
                            className="cart-remove-btn" 
                            onClick={() => removeFromCart(item.id)}
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                  <li>
                    <div style={{ textAlign: 'center', padding: '10px' }}>
                      <div style={{ fontWeight: 'bold', marginBottom: '10px', color: '#fff' }}>
                        Total: {cartTotal.toFixed(2)} L.E
                      </div>
                      <a 
                        href="./cart" 
                        style={{ 
                          background: '#19183B', 
                          color: 'white', 
                          padding: '8px 15px', 
                          borderRadius: '20px', 
                          textDecoration: 'none', 
                          fontSize: '14px', 
                          display: 'inline-block' 
                        }}
                      >
                        Checkout
                      </a>
                    </div>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <ul className="ul-cat">
          <li><a href="#corner">Corner Sofa</a></li>
          <li><a href="#bedrooms">Bedrooms</a></li>
          <li><a href="#chairs">Chairs</a></li>
        </ul>

        <span 
          className="barkmode" 
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
        </span>

        <div className="setting" ref={settingsRef}>
          <input 
            type="checkbox" 
            id="sett" 
            checked={settingsDropdownOpen}
            onChange={(e) => setSettingsDropdownOpen(e.target.checked)}
          />
          <label htmlFor="sett">
            <div className="burger">
              <span className="burger-layer span1"></span>
              <span className="burger-layer span2"></span>
              <span className="burger-layer span3"></span>
            </div>
          </label>
          <div className="sett-list">
            <ul>
              <li><a href="#corner">Corner Sofa</a></li>
              <hr />
              <li><a href="#bedrooms">Bedrooms</a></li>
              <hr />
              <li><a href="#chairs">Chairs</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '100px',
          right: '20px',
          backgroundColor: '#19183B',
          color: 'white',
          padding: '15px 20px',
          borderRadius: '5px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          zIndex: 10000,
          fontWeight: 'bold',
          transition: 'all 0.3s ease'
        }}>
          {notification}
        </div>
      )}
    </>
  );
};

export default Navbar;