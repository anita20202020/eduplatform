import React, { useState } from 'react';

export default function LecturerCard({ lecturer }) {
  const [showThemes, setShowThemes] = useState(false);

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '10px', padding: '20px', display: 'flex', gap: '30px', marginBottom: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px' }}>
        <img 
          src={lecturer.photo || "https://via.placeholder.com/200x250?text=Photo"} 
          alt={lecturer.name} 
          style={{ width: '200px', height: '250px', objectFit: 'cover', borderRadius: '10px', backgroundColor: '#eee' }} 
        />
        <div style={{ width: '100%', height: '4px', backgroundColor: '#2b4bd1', marginTop: '10px' }}></div>
      </div>

      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '26px', margin: '0 0 10px 0' }}>{lecturer.name}</h3>
        <p style={{ color: '#666', margin: '0 0 5px 0' }}><strong>Степень:</strong> {lecturer.degree}</p>
        <p style={{ color: '#666', margin: '0 0 5px 0' }}><strong>Стаж:</strong> {lecturer.experience}</p>
        <p style={{ color: '#666', margin: '0 0 15px 0' }}><strong>Образование:</strong> {lecturer.education}</p>

        <div style={{ marginBottom: '15px' }}>
          <strong>Дисциплины:</strong>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '5px' }}>
            {lecturer.disciplines.map((disc, i) => (
              <span key={i} style={{ backgroundColor: '#e6efff', color: '#2b4bd1', padding: '5px 10px', borderRadius: '15px', fontSize: '14px' }}>
                {disc.title}
              </span>
            ))}
          </div>
        </div>

        <button 
          onClick={() => setShowThemes(!showThemes)}
          style={{ background: 'none', border: 'none', color: '#2b4bd1', cursor: 'pointer', padding: 0, fontWeight: 'bold', marginBottom: '15px' }}
        >
          {showThemes ? 'Скрыть программу обучения ↑' : 'Показать программу обучения ↓'}
        </button>

        {showThemes && (
          <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
            {lecturer.disciplines.map((disc, i) => (
              <div key={i} style={{ marginBottom: '15px' }}>
                <strong style={{ display: 'block', marginBottom: '5px' }}>{disc.title}</strong>
                <ol style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#444' }}>
                  {disc.topics.map((topic, j) => <li key={j} style={{ marginBottom: '3px' }}>{topic}</li>)}
                </ol>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #eee', paddingTop: '15px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#888', marginBottom: '5px' }}>Тарифы:</div>
            {lecturer.tariffs.map((t, i) => (
              <div key={i} style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '3px' }}>{t.name}: <span style={{ color: '#2b4bd1' }}>{t.price}</span></div>
            ))}
          </div>
          
          <div style={{ maxWidth: '300px', fontStyle: 'italic', color: '#555', fontSize: '14px', borderLeft: '3px solid #8faae8', paddingLeft: '10px' }}>
            "{lecturer.quote}"
          </div>
        </div>

      </div>
    </div>
  );
}