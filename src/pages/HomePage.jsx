import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import './HomePage.css';

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="homepage">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Your everyday essentials, delivered fast.</h1>
          <p>Discover curated products. Demo with React, Redux and CSS.</p>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1521334884684-d80222895322?w=800" alt="Hero" />
        </div>
      </section>

      {/* WEATHER SECTION */}
      <section className="weather">
        <h2>Current Weather (Rome)</h2>
        <p>18°C</p>
        <small>Realtime via Open-Meteo</small>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured">
        <h2>Featured</h2>
        {status === 'loading' ? (
          <Loader />
        ) : (
          <div className="grid cols-4">
            {items.slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} onAdd={() => {}} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}