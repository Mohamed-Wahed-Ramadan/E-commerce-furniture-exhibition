import React, { useState, useEffect } from "react";
import "./cart.css";

function Cart() {
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);

  // تحميل الكارت من localStorage عند أول تحميل
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("shoppingCart");
      if (storedCart) {
        const parsedCart = JSON.parse(storedCart);
        if (Array.isArray(parsedCart)) {
          setCart(parsedCart);
        }
      }
    } catch (error) {
      console.error("Error loading cart from localStorage:", error);
      setCart([]);
    }
  }, []);

  // تحديث الـ summary كل ما الكارت يتغير
  useEffect(() => {
    let sub = 0;
    let disc = 0;

    cart.forEach(item => {
      sub += item.price * item.quantity;
      if (item.originalPrice && item.originalPrice > item.price) {
        disc += (item.originalPrice - item.price) * item.quantity;
      }
    });

    const extraDiscount = sub >= 500 ? 50 : 0;
    disc += extraDiscount;

    setSubtotal(sub);
    setDiscount(disc);
    setTotal(sub - disc);

    try {
      localStorage.setItem("shoppingCart", JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [cart]);

  // باقي الدوال كما هي...
  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: Math.min(item.quantity + 1, 100) } : item
    ));
  };

  const decreaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item
    ));
  };

  const updateQuantity = (id, value) => {
    let q = parseInt(value, 10) || 1;
    if (q < 1) q = 1;
    if (q > 100) q = 100;

    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: q } : item
    ));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const checkout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setShowModal(true);
  };

  const confirmCheckout = () => {
    localStorage.removeItem("shoppingCart");
    setCart([]);
    setShowModal(false);
    alert("✅ Order placed successfully!");
  };

  return (
    <main className="cart-container ">
      <h1>Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <i className="fas fa-shopping-cart" style={{ fontSize: "48px", marginBottom: "20px", display: "block" }}></i>
          <h3>Your cart is empty</h3>
          <a href="/" className="btn-a">Go Shopping</a>
        </div>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Image</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td><img src={item.image_url} width="80" alt={item.name} /></td>
                  <td>{item.price} EGP</td>
                  <td>
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      max="100"
                      onChange={(e) => updateQuantity(item.id, e.target.value)}
                    />
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </td>
                  <td>{(item.price * item.quantity).toFixed(2)} EGP</td>
                  <td><button onClick={() => removeItem(item.id)}><i className="fas fa-trash"></i></button></td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* SUMMARY */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Subtotal: <span>{subtotal.toFixed(2)} EGP</span></p>
            <p>Discount: <span>-{discount.toFixed(2)} EGP</span></p>
            <p><strong>Total: <span>{total.toFixed(2)} EGP</span></strong></p>
            <button className="checkout-btn" onClick={checkout}>Proceed to Checkout</button>
          </div>
        </>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>✅ Order Placed Successfully!</h3>
            <p>Thank you for shopping with us. Click below to continue.</p>
            <div className="modal-buttons">
              <button onClick={confirmCheckout}>OK</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Cart;