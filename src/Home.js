import React, { useState, useEffect } from 'react';
import "./home.css"; 


const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [slideQuantity, setSlideQuantity] = useState(1);
  const [notification, setNotification] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load products on mount
  useEffect(() => {
    loadProducts();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load products from JSON
  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('./jsonscript.json');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setProducts(data);
      
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Error loading products:', error);
      setLoading(false);
      showNotificationMessage('Error loading products. Please check if the JSON file exists.');
    }
  };

  // Group products by category
  const groupProductsByCategory = () => {
    return products.reduce((grouped, product) => {
      const category = product.category;
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(product);
      return grouped;
    }, {});
  };

  // Calculate discounted price
  const calculateDiscountedPrice = (price, discount) => {
    if (discount > 0) {
      return Math.round(price - (price * discount / 100));
    }
    return price;
  };

  // Show product details
  const showProductDetails = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setSlideQuantity(1);
      localStorage.setItem('shown-product', JSON.stringify(product));
      document.body.style.overflow = 'hidden';
    }
  };

  // Close slide
  const closeSlide = () => {
    setSelectedProduct(null);
    setSlideQuantity(1);
    document.body.style.overflow = '';
    localStorage.removeItem('shown-product');
  };

  // Add to cart
  const addToCart = (productId, quantity = 1) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('shoppingCart') || '[]');
    const existingItem = cart.find(item => item.id === productId);
    
    const discountedPrice = calculateDiscountedPrice(product.price, product.discount_percentage);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: discountedPrice,
        originalPrice: product.price,
        discount: product.discount_percentage,
        image_url: product.image_url,
        quantity: quantity
      });
    }
    
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    
    // Trigger cart update event
    window.dispatchEvent(new Event('cartUpdated'));
    
    showNotificationMessage(`${product.name} added to cart!`);
  };

  // Add to cart from slide
  const addToCartFromSlide = () => {
    if (selectedProduct) {
      addToCart(selectedProduct.id, slideQuantity);
      closeSlide();
    }
  };

  // Save product for details page
  const saveProductForDetails = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      localStorage.setItem('selectedProduct', JSON.stringify(product));
    }
  };

  // Show notification
  const showNotificationMessage = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle scroll for scroll-to-top button
  const handleScroll = () => {
    setShowScrollTop(window.scrollY > 300);
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Increase/Decrease quantity
  const increaseQuantity = () => {
    if (slideQuantity < 10) setSlideQuantity(slideQuantity + 1);
  };

  const decreaseQuantity = () => {
    if (slideQuantity > 1) setSlideQuantity(slideQuantity - 1);
  };

  const productsByCategory = groupProductsByCategory();

  return (
    <>
      {/* Loading Screen */}
      {loading && (
        <div id="loading-screen">
          <div className="loading-content">
            <div className="loading-spinner"></div>
            <p>Loading FurniStore...</p>
          </div>
        </div>
      )}

      {/* Scroll to Top Button */}
      <button 
        id="scrollToTop" 
        className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
      >
        <i className="fas fa-chevron-up"></i>
      </button>

      {/* Main Content */}
      <div className="main-content">
        {Object.keys(productsByCategory).map((category) => (
          <section 
            key={category}
            className={`cat-${category.toLowerCase().replace(/\s+/g, '')} sec-pro`}
            id={category.toLowerCase().replace(/\s+/g, '')}
          >
            <div className="title">
              <h2>{category}</h2>
              <span className="title-border"></span>
            </div>
            <br /><br />
            <div className="pro-items">
              {productsByCategory[category].map((product) => {
                const discountedPrice = calculateDiscountedPrice(product.price, product.discount_percentage);
                const hasDiscount = product.discount_percentage > 0;
                
                return (
                  <div 
                    key={product.id}
                    className="pro-body"
                    data-product-id={product.id}
                  >
                    <img src={product.image_url} alt={product.name} loading="lazy" />
                    
                    <span className="p-style"></span>
                    <span className="p-style2"></span>
                    <span className="price">{discountedPrice} L.E</span>
                    
                    <span className="a-style"></span>
                    <span className="a-style2"></span>
                    <span className="add">
                      <button 
                        className="btnAdd" 
                        onClick={() => addToCart(product.id)}
                      >
                        <i className="fas fa-plus"></i>
                      </button>
                    </span>
                    
                    {hasDiscount && (
                      <span className="dis">{product.discount_percentage}%</span>
                    )}
                    
                    <span className="stars">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="far fa-star"></i>
                    </span>
                    
                    <button 
                      className="more-details" 
                      onClick={() => showProductDetails(product.id)}
                    >
                      More Details
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Product Slide */}
      {selectedProduct && (
        <>
          <div className="slide-overlay active" onClick={closeSlide}></div>
          <div className="show-slide active">
            <button className="close-slide" onClick={closeSlide}>&times;</button>
            <img 
              src={selectedProduct.image_url} 
              alt={selectedProduct.name} 
              className="show-img" 
            />
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.short_description}</p>
            
            <div className="quantity-controls">
              <span className="show-price">
                {calculateDiscountedPrice(selectedProduct.price, selectedProduct.discount_percentage)} L.E
              </span>
              <button className="quantity-btn" onClick={decreaseQuantity}>-</button>
              <input 
                type="number" 
                value={slideQuantity} 
                min="1" 
                max="10" 
                className="quantity-input" 
                id="slide-quantity"
                readOnly
              />
              <button className="quantity-btn" onClick={increaseQuantity}>+</button>
            </div>
            
            <div className="slide-buttons">
              <button className="addcart" onClick={addToCartFromSlide}>
                Add to Cart
              </button>
              <button className="product-bage">
                <a 
                  href="./product" 
                  onClick={() => saveProductForDetails(selectedProduct.id)}
                >
                  For More Details
                </a>
              </button>
            </div>
          </div>
        </>
      )}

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

export default HomePage;