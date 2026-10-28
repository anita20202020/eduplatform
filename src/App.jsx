import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LecturersPage from './pages/LecturersPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
      <Header setPage={setCurrentPage} />
      
      <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '20px' }}>
        {currentPage === 'home' && <HomePage setPage={setCurrentPage} />}
        {currentPage === 'lecturers' && <LecturersPage />}
      </main>

      <Footer />
    </div>
  );
}