import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} E-Store. All rights reserved.</p>
      <p>
        <a href="/privacy">Privacy Policy</a> | 
        <a href="/terms"> Terms</a>
      </p>
    </footer>
  );
}
