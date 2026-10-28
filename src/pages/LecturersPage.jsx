import React from 'react';
import { lecturers } from '../data/lecturers';
import LecturerCard from '../components/LecturerCard';

export default function LecturersPage() {
  return (
    <div style={{ marginTop: '20px' }}>
      <h2 style={{ fontSize: '32px', marginBottom: '30px' }}>Наши преподаватели</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {lecturers.map(lecturer => (
          <LecturerCard key={lecturer.id} lecturer={lecturer} />
        ))}
      </div>
    </div>
  );
}