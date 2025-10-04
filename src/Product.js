import React, { useEffect, useState } from "react";
import "./product.css";

const Product = () => {
  const [product, setProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedProduct = JSON.parse(localStorage.getItem("selectedProduct"));
    if (savedProduct) {
      setProduct(savedProduct);
    }
    updateCartUI();
  }, []);

  const updateCartUI = () => {
    const cart = JSON.parse(localStorage.getItem("shoppingCart") || "[]");
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(totalItems);
  };

  const addToCart = () => {
    if (!product) return;

    const discountedPrice =
      product.discount_percentage > 0
        ? Math.round(
            product.price - (product.price * product.discount_percentage) / 100
          )
        : product.price;

    let cart = JSON.parse(localStorage.getItem("shoppingCart") || "[]");
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        price: discountedPrice,
        quantity: 1,
      });
    }

    localStorage.setItem("shoppingCart", JSON.stringify(cart));
    updateCartUI();
    alert(`${product.name} added to cart!`);
  };

  if (!product) {
    return (
      <h2 className="no-product">
        No product selected!
      </h2>
    );
  }

  const discountedPrice =
    product.discount_percentage > 0
      ? Math.round(
          product.price - (product.price * product.discount_percentage) / 100
        )
      : product.price;

  return (
    <div className="product-det">
        <div className="product-details">
      <img src={product.image_url} alt={product.name} />
      <h2>{product.name}</h2>
      <p>
        <strong>Category:</strong> {product.category}
      </p>
      <p>{product.short_description}</p>
      <p>{product.detailed_description}</p>
      <p>
        <span className="price2">{discountedPrice} L.E</span>
        {product.discount_percentage > 0 && (
          <span className="discount">({product.discount_percentage}% OFF)</span>
        )}
      </p>
      <button className="btn3" onClick={addToCart}>Add to Cart</button>
    </div>
    </div>
  );
};

export default Product;
