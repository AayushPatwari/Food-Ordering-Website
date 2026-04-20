import React from 'react';
import { Link } from "react-router-dom";
import logo from "../Photos/rest_logo.png";
import "../contact.css"

export default function Contact() {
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

  const inputStyle = {
    padding: '0.7rem',
    width: '100%',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '1rem',
  };

  const buttonStyle = {
    padding: '0.9rem',
    backgroundColor: '#FF6347',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    cursor: 'pointer',
  };
  

  return (
    <>
    <div className="navbar" style={{display:'flex', justifyContent:'space-between',backgroundColor: 'rgb(246, 246, 246)'}}>
        <img src={logo} alt="logo" className="img" style={{width:'60px', height:'60px'}}/>
         <nav className="nav-links"  style={{ display: 'flex', gap: '1.5rem', fontSize: '1.1rem'}}>
          <Link to="/" >Home</Link>
          <Link to="/about" >About</Link>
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
          Contact Us
        </h1>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Customer Support</h2>
          <ul style={listStyle}>
            <li>📞 Phone: +91-9876543XXX</li>
            <li>📧 Email: support@orderrush.com</li>
            <li>🏢 Address: 123 Food Street, Gourmet City, India</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Get in touch</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label>Name</label><br />
              <input type="text" placeholder="Enter Name" style={inputStyle} />
            </div>

            <div>
              <label>Email</label><br />
              <input type="email" placeholder="Enter Email Address" style={inputStyle} />
            </div>

            <div>
              <label>Message</label><br />
              <textarea rows="5" placeholder="Enter Message" style={{ ...inputStyle, resize: 'none' }}></textarea>
            </div>

            <button type="submit" style={buttonStyle}>
              Submit
            </button>
            <p style={{ fontSize: '1rem', color: '#666', marginTop: '0.5rem' }}>
               By contacting us you agree to the <a href='//' style={{ color: '#FF6347', textDecoration: 'none' }}>Terms and Conditions</a> and <a href='//' style={{ color: '#FF6347', textDecoration: 'none' }}>Privacy Policy</a>.
            </p>
          </form>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Find us on</h2>
          <ul style={listStyle}>
            <li>📸 Instagram: @OrderRush</li>
            <li>📘 Facebook: OrderRush Official</li>
            <li>🐦 Twitter: @OrderRushApp</li>
            <li>🔗 LinkedIn: OrderRush Pvt. Ltd.</li>
          </ul>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Find Us</h2>
          <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
            <iframe
              title="OrderRush Location"
              src="https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Customer Support Hours</h2>
          <p style={{ fontSize: '1.1rem' }}>🕐 Available 24/7 — Always ready to assist you.</p>
        </section>

        <section style={{ ...sectionStyle, backgroundColor: '#fffaf0' }}>
          <h2 style={headingStyle}>Important</h2>
          <p style={{ fontSize: '1.1rem' }}>
            For quick resolution, please provide your order ID and registered mobile number while contacting us.
          </p>
        </section>

      </div>
    </div>
    </>
  );
}


