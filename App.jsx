import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaSearch, FaBars, FaTimes, FaTrash } from 'react-icons/fa';
import HeroSlider from './HeroSlider';
import Footer from './Footer';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");

  const menuItems = [
    { name: "Biryani", price: 250, file: "biryani.jpg" },
    { name: "Burger", price: 150, file: "burger.jpg" },
    { name: "Cheese Balls", price: 200, file: "cheese balls.jpg" },
    { name: "Chicken Bread", price: 180, file: "chicken bread.jpg" },
    { name: "Chilli Oil", price: 100, file: "chilli oil.jpg" },
    { name: "Eggs", price: 50, file: "eggs.jpg" },
    { name: "Pasta", price: 300, file: "pasta.jpg" },
    { name: "Pizza", price: 500, file: "pizza.jpg" },
    { name: "Samosa", price: 30, file: "samosa.jpg" },
    { name: "Shawarma", price: 150, file: "shawarma.jpg" },
    { name: "Cake Slice", price: 250, file: "cake.jpg" },
    { name: "Choclate brwonies", price: 200, file: "choclate brwonies.jpg" }
  ];

  const addToCart = (item) => {
    setCart([...cart, { ...item, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const handleOrder = () => {
    setToast(" Order has been placed successfully!");
    setCart([]);
    setShowCart(false);
    setTimeout(() => setToast(""), 3000);
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="app-container">
      {toast && <div className="toast-notification">{toast}</div>}
      {showCart && <div className="overlay" onClick={() => setShowCart(false)}></div>}

      <nav className="navbar">
        <div className="logo"><img src="/image/logo.jpg" alt="Food Hub" /><span>Food Hub</span></div>
        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <a href="#home">Home</a><a href="#menu">Menu</a><a href="#offers">Special Offers</a><a href="#about">About Us</a><a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <FaSearch className="icon" />
          <div className="cart-wrapper" onClick={() => setShowCart(true)} style={{cursor: 'pointer'}}>
            <FaShoppingCart className="icon" /><span className="badge">{cart.length}</span>
          </div>
          <button className="order-btn">Explore Menu</button>
          <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <FaTimes /> : <FaBars />}</div>
        </div>
      </nav>

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${showCart ? 'open' : ''}`}>
        <div className="cart-header"><h3>Your Cart</h3><FaTimes onClick={() => setShowCart(false)} style={{cursor:'pointer'}} /></div>
        <div className="cart-items">
          {cart.length === 0 ? <p className="empty-msg">Your cart is empty </p> : 
            cart.map((item) => (
              <div key={item.cartId} className="cart-item">
                <img src={`/image/${item.file}`} alt={item.name} />
                <div><p>{item.name}</p><span>Rs.{item.price}</span></div>
                <FaTrash onClick={() => removeFromCart(item.cartId)} className="trash-icon" />
              </div>
            ))
          }
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <h4>Total Price: Rs.{totalPrice}</h4>
            <button className="clear-btn" onClick={() => setCart([])}>Clear Cart</button>
            <button className="order-now-btn" onClick={handleOrder}>Order Now</button>
          </div>
        )}
      </div>

      <HeroSlider />
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div key={index} className="card">
            <img src={`/image/${item.file}`} alt={item.name} />
            <div className="card-content">
              <h3>{item.name}</h3>
              <p>Rs.{item.price}</p>
              <button className="card-order-btn" onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default App;