import React, { useState, useEffect } from "react";
import "./dis .css";

const Discount = () => {
  const [products, setProducts] = useState([]);
  const [notification, setNotification] = useState(null);

  // تحميل المنتجات من JSON
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch("/jsonscript.json"); // خلي الملف جوة public
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error loading products:", error);
        showNotification("Error loading products. Please check JSON file.");
      }
    };
    loadProducts();
  }, []);

  // إشعار
  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  // إضافة للسلة
  const addToCart = (productId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("shoppingCart") || "[]");
    const existingItem = cart.find((item) => item.id === productId);

    const discountedPrice =
      product.price - (product.price * product.discount_percentage) / 100;

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: discountedPrice,
        originalPrice: product.price,
        discount: product.discount_percentage,
        image_url: product.image_url,
        quantity: 1,
      });
    }

    localStorage.setItem("shoppingCart", JSON.stringify(cart));
    showNotification(`${product.name} added to cart!`);
  };

  // حفظ المنتج للتفاصيل
  const saveProductForDetails = (productId) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      localStorage.setItem("selectedProduct", JSON.stringify(product));
      localStorage.setItem("selectedProductId", productId);
      window.location.href = "/product"; // لو عامل product page كـ static
    }
  };

  return (
    <div className="discount-page container ">
      <div className="cards-container">
        {products
          .filter((p) => p.discount_percentage > 0)
          .map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image_url} alt={product.name} />
              <div className="card-content">
                <h3>{product.name}</h3>
                <h5>{product.category}</h5>
                <p>{product.short_description}</p>
                <span className="old-price">{product.price} L.E</span>
                <span className="new-price">
                  {product.price -
                    (product.price * product.discount_percentage) / 100}
                  L.E
                </span>
                <br />
                <button
                  className="btn"
                  onClick={() => saveProductForDetails(product.id)}
                >
                  Details
                </button>
                <button className="btn" onClick={() => addToCart(product.id)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* إشعار */}
      {notification && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            backgroundColor: "#19183B",
            color: "white",
            padding: "15px 20px",
            borderRadius: "5px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            zIndex: 10000,
            fontWeight: "bold",
            transition: "all 0.3s ease",
          }}
        >
          {notification}
        </div>
      )}
    </div>
  );
};

export default Discount;
