import React from 'react';

export default function Partners() {
  return (
    <section style={{ marginTop: '50px', marginBottom: '50px' }}>
      <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '20px', fontWeight: '800' }}>
        Наши партнеры
      </h2>
      
      <div style={{ display: 'flex', gap: '30px' }}>
        {/* Карточка 1: ICL */}
        <a 
          href="https://icl.ru/" 
          target="_blank" 
          rel="noreferrer" 
          style={{ 
            flex: 1, 
            textDecoration: 'none', 
            color: 'inherit', 
            backgroundColor: 'white', 
            padding: '30px', 
            borderRadius: '15px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)', 
            display: 'block',
            transition: 'all 0.3s ease',
            border: '1px solid transparent'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
            e.currentTarget.style.borderColor = '#fca5a5';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
            e.currentTarget.style.borderColor = 'transparent';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '32px', fontWeight: '900', color: '#e11d48', letterSpacing: '-1px' }}>ICL</span>
            <span style={{ fontSize: '28px', color: '#999', fontWeight: '300' }}>↗</span>
          </div>
          <p style={{ fontSize: '15px', lineHeight: '1.5', margin: 0, color: '#555' }}>
            ICL — высокотехнологичная, динамично развивающаяся группа компаний, входящая в число крупнейших ИТ-компаний России, предоставляющая весь спектр ИТ-услуг и решений.
          </p>
        </a>

        {/* Карточка 2: Татнефть */}
        <a 
          href="https://www.tatneft.ru/" 
          target="_blank" 
          rel="noreferrer" 
          style={{ 
            flex: 1, 
            textDecoration: 'none', 
            color: 'inherit', 
            backgroundColor: 'white', 
            padding: '30px', 
            borderRadius: '15px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)', 
            display: 'block',
            transition: 'all 0.3s ease',
            border: '1px solid transparent'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
            e.currentTarget.style.borderColor = '#86efac';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
            e.currentTarget.style.borderColor = 'transparent';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '28px', fontWeight: '900', color: '#008c45', letterSpacing: '-1px' }}>ТАТНЕФТЬ</span>
            <span style={{ fontSize: '28px', color: '#999', fontWeight: '300' }}>↗</span>
          </div>
          <p style={{ fontSize: '15px', lineHeight: '1.5', margin: 0, color: '#555' }}>
            «Татнефть» — одна из крупнейших российских вертикально-интегрированных компаний, в составе которой динамично развиваются нефтегазодобыча и нефтепереработка.
          </p>
        </a>
      </div>
    </section>
  );
}