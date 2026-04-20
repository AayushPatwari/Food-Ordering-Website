import React from "react";
import { Link } from "react-router-dom";
import logo from "../Photos/rest_logo.png";

export default function About() {
  const sectionStyle = {
    backgroundColor: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    borderRadius: '12px',
    padding: '2rem',
    marginBottom: '2.5rem',
    transition: 'all 0.3s ease',
  };

  const headingStyle = {
    color: '#FF6347',
    fontSize: '1.8rem',
    marginBottom: '1rem',
    borderBottom: '2px solid #FF6347',
    paddingBottom: '0.5rem',
  };

  const listStyle = {
    listStyle: 'none',
    padding: 0,
    lineHeight: '1.8rem',
    fontSize: '1.05rem',
  };

  return (
    <>

        <div className="navbar" style={{display:'flex', justifyContent:'space-between',backgroundColor: 'rgb(246, 246, 246)'}}>
        <img src={logo} alt="logo" className="img" style={{width:'60px', height:'60px'}}/>
         <nav className="nav-links" style={{ display: 'flex', gap: '1.5rem', fontSize: '1.1rem'}}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>

    <div style={{
      backgroundColor: '#f6f6f6',
      
      padding: '3rem 1rem',
      fontFamily: 'Segoe UI, sans-serif',
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: 'auto',
      }}>

        <h1 style={{
          textAlign: 'center',
          marginBottom: '3rem',
          color: '#333',
          fontSize: '3rem',
          fontWeight: '700',
        }}>
          About Us
        </h1>

        <section style={sectionStyle}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            Welcome to <strong>OrderRush</strong>, where every bite matters!
          </p>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            We believe food isn't just fuel — it's an experience. Our mission is to deliver happiness and satisfaction to your doorstep by connecting you to your favorite restaurants, fast and fresh.
          </p>
          <p style={{ fontSize: '1.1rem' }}>
            Whether you're craving pizza from Domino's, burgers from McDonald's, or desserts from Baskin Robbins — we've got you covered.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Why Choose Us?</h2>
          <ol style={listStyle}>
            <li>✅ Wide variety of restaurants</li>
            <li>✅ Quick and reliable delivery</li>
            <li>✅ Easy-to-use interface</li>
            <li>✅ Customer-first service</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>What Makes Us Different</h2>
          <ul style={listStyle}>
            <li>🍽 Wide Selection — Local & global brands</li>
            <li>🚀 Fast Delivery — Avg. time under 30 minutes</li>
            <li>🎯 Smooth App UX — Seamless ordering</li>
            <li>💳 Secure Payments — Multiple options</li>
            <li>📞 24/7 Customer Support — Always ready</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>How It Works</h2>
          <ol style={listStyle}>
            <li><strong>Browse:</strong> Hundreds of restaurants at your fingertips</li>
            <li><strong>Order:</strong> Customize & checkout easily</li>
            <li><strong>Track:</strong> Real-time delivery tracking</li>
            <li><strong>Enjoy:</strong> Hot & fresh food at your door</li>
          </ol>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Our Vision</h2>
          <p style={{ fontSize: '1.1rem' }}>
            To redefine the food ordering experience by blending technology, convenience, and premium service.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Our Mission</h2>
          <p style={{ fontSize: '1.1rem' }}>
            Bringing the world's best cuisines directly to your doorstep in just a few taps.
          </p>
        </section>
        
        <section style={{ ...sectionStyle, backgroundColor: '#fffaf0' }}>
          <h2 style={headingStyle}>Our Core Values</h2>
          <ul style={listStyle}>
            <li>🌟 Customer Satisfaction First</li>
            <li>🌿 Hygiene & Safety Standards</li>
            <li>🚀 Lightning-fast Delivery</li>
            <li>🤝 Partner Empowerment</li>
            <li>📊 Transparent Operations</li>
          </ul>
        </section>

      </div>
    </div>
    </>
  );
}


