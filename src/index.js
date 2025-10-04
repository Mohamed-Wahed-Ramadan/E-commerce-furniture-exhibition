import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from './Navbar';
import Cart from "./Cart";
import Product from "./Product";
import Home from "./Home";
import Footer from "./footer";
import Discount from "./discount";

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={ 
            <>
              <Home />
              <Footer />
            </> } />
        <Route path="/cart" element={<Cart />} />
        <Route path="/discount" element={<Discount />} />
        <Route path="/product" element={<Product />} />
      </Routes>
    </Router>
  </React.StrictMode>
);

reportWebVitals();
