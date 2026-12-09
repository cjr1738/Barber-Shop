// src/components/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header style={{
      backgroundColor: '#f4f4f4',
      padding: '20px 0',
      textAlign: 'center',
      fontFamily: 'Courier New, Courier, monospace',
      backgroundImage: 'url("/path/to/wood-texture.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      <div style={{
        maxWidth: '100px',
        height: 'auto'
      }}>
        <img src="/path/to/vintage-logo.png" alt="Vintage Barber Shop Logo" />
      </div>
      <nav style={{
        marginTop: '20px'
      }}>
        <ul style={{
          listStyleType: 'none',
          padding: '0'
        }}>
          <li style={{
            display: 'inline',
            margin: '0 15px'
          }}>
            <a href="/" style={{
              textDecoration: 'none',
              color: '#333',
              fontSize: '18px',
              fontWeight: 'bold',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
            }}>Home</a>
          </li>
          <li style={{
            display: 'inline',
            margin: '0 15px'
          }}>
            <a href="/services" style={{
              textDecoration: 'none',
              color: '#333',
              fontSize: '18px',
              fontWeight: 'bold',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
            }}>Services</a>
          </li>
          <li style={{
            display: 'inline',
            margin: '0 15px'
          }}>
            <a href="/about" style={{
              textDecoration: 'none',
              color: '#333',
              fontSize: '18px',
              fontWeight: 'bold',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
            }}>About</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;