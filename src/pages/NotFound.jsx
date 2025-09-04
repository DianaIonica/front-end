import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className='container center' style={{paddingTop:40}}>
      <h1>404 - Page Not Found</h1>
      <Link to='/' className='button' style={{marginTop:12}}>Go Home</Link>
    </div>
  );
}