import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="not-found-page">
      <h2>404</h2>
      <p>Halaman tidak ditemukan.</p>
      <p>
        Kembali ke <Link to="/">Halaman Utama</Link>
      </p>
    </section>
  );
}

export default NotFoundPage;