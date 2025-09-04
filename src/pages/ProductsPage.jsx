import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import SearchBar from '../components/SearchBar';
import './ProductsPage.css';

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector(state => state.products);
  const [query, setQuery] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filtered = items.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="products-page">
      <h1>Shop All Products</h1>
      <SearchBar value={query} onChange={setQuery} />

      {status === 'loading' ? (
        <Loader />
      ) : (
        <div className="products-grid">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onAdd={() => {}} />
          ))}
        </div>
      )}
    </div>
  );
}
