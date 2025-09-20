import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div style={{
      height: 'calc(100vh - 64px)',
      backgroundImage: 'url(/assets/landing-bg.jpg)',
      backgroundSize: 'cover',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      textShadow: '0 1px 4px rgba(0,0,0,0.6)',
      padding: 24
    }}>
      <div style={{background: 'rgba(0,0,0,0.35)', padding: 24, borderRadius: 8, maxWidth: 700}}>
        <h1>Paradise Nursery</h1>
        <p>
          Paradise Nursery grows and curates beautiful, healthy houseplants to brighten homes and purify the air. From beginner-friendly succulents to statement foliage, we have a plant for every space.
        </p>
        <Link to="/products">
          <button style={{padding: '10px 16px', background: 'white', borderRadius:6, cursor:'pointer'}}>Get Started</button>
        </Link>
      </div>
    </div>
  );
}
