import React from 'react';

export default function Header({ setPage }) {
  return (
    <header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '15px 40px', 
      backgroundColor: '#8faae8', 
      color: 'white' 
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setPage('home')}>
        EduPlatform
      </div>
      
      <nav style={{ display: 'flex', gap: '30px', fontSize: '18px', fontWeight: '500' }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setPage('home')}>Главная</span>
        <span style={{ cursor: 'pointer' }} onClick={() => alert('Раздел в разработке')}>Партнеры</span>
        <span style={{ cursor: 'pointer' }} onClick={() => alert('Раздел в разработке')}>О нас</span>
        <span style={{ cursor: 'pointer' }} onClick={() => setPage('lecturers')}>Лекторы</span>
      </nav>

      <div style={{ display: 'flex', gap: '15px' }}>
        <button style={{ padding: '8px 16px', borderRadius: '5px', border: 'none', cursor: 'pointer', backgroundColor: 'transparent', color: 'white', fontWeight: 'bold' }}>
          Войти
        </button>
        <button style={{ padding: '8px 16px', borderRadius: '5px', border: 'none', cursor: 'pointer', backgroundColor: 'white', color: '#8faae8', fontWeight: 'bold' }}>
          Записаться
        </button>
      </div>
    </header>
  );
}