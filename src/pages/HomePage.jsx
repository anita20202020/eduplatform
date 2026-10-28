import React from 'react';
import Partners from '../components/Partners';

export default function HomePage({ setPage }) {
  return (
    <>
      {/* Блок Hero */}
      <section style={{ display: 'flex', gap: '40px', backgroundColor: 'white', padding: '40px', borderRadius: '15px', marginTop: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
        <img 
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop" 
          alt="Лектор" 
          style={{ width: '400px', height: '300px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} 
        />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontSize: '38px', fontWeight: '800', lineHeight: '1.2', margin: '0 0 25px 0', color: '#1a1a1a' }}>
            Наши лекторы — признанные специалисты в своих областях, готовые делиться опытом и знаниями.
          </h1>
          

          <button 
            onClick={() => setPage('lecturers')} 
            style={{ 
              backgroundColor: '#8faae8', 
              color: 'white', 
              border: 'none', 
              padding: '15px 30px', 
              fontSize: '18px', 
              fontWeight: 'bold', 
              borderRadius: '30px', 
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              width: 'fit-content',
              boxShadow: '0 4px 15px rgba(143, 170, 232, 0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(43, 75, 209, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(43, 75, 209, 0.4)';
            }}
          >
            Найти лектора <span>→</span>
          </button>
        </div>
      </section>

      {/* Блок О нас */}
      <section style={{ backgroundColor: 'white', padding: '40px', borderRadius: '15px', marginTop: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
        <p style={{ fontSize: '22px', lineHeight: '1.6', fontWeight: '500', margin: 0, color: '#333' }}>
          Наша учебная платформа соединяет компании, образовательные учреждения и НКО 
          с <strong style={{ color: '#2b4bd1' }}>профессиональными лекторами</strong>, спикерами и тренерами.
          Мы упрощаем процесс подбора, бронирования и организации лекций, помогая находить экспертов, 
          которые не просто делятся знаниями, но и вдохновляют аудиторию.
        </p>
      </section>

      <Partners />
    </>
  );
}