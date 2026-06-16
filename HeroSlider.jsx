import React, { useState, useEffect } from 'react';
import './HeroSlider.css';

const slides = [
  { image: '/image/banner3.jpg', title: 'Savor the Perfection', desc: 'Crafted with passion, served fresh to you.' },
  { image: '/image/banner5.jpg', title: 'Authentic Flavors Only', desc: 'Tradition meets taste in every bite.' },
  { image: '/image/banner1.jpg', title: 'Crispy & Golden', desc: 'Hot, delicious, and delivered in minutes.' }
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000); // 4 Seconds standard branding time
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-slider">
      <div className="slider-container" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, index) => (
          <div key={index} className="slide" style={{ backgroundImage: `url(${slide.image})` }}>
            <div className="gradient-overlay">
              <div className="hero-content">
                <h1>{slide.title}</h1>
                <p>{slide.desc}</p>
                <div className="cta-buttons">
                  
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="nav-arrow left" onClick={() => setCurrent(prev => prev === 0 ? slides.length - 1 : prev - 1)}>❮</button>
      <button className="nav-arrow right" onClick={() => setCurrent(prev => prev === slides.length - 1 ? 0 : prev + 1)}>❯</button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <span key={index} className={index === current ? 'dot active' : 'dot'} onClick={() => setCurrent(index)}></span>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;