import React from 'react';

const features = [
  { label: 'Fees Due', icon: '💲' },
  { label: 'Attendance Status', icon: '📋' },
  { label: 'Assignment', icon: '📄' },
  { label: 'Syllabus', icon: '📘' },
  { label: 'Study Material', icon: '📦' },
  { label: 'News/Notices', icon: '📰' },
  { label: 'Time Table', icon: '⏰' },
  { label: 'Library', icon: '📚' },
  { label: 'Save Attendance', icon: '📲' }
];

const FeatureGrid = () => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '10px',
      padding: '15px'
    }}>
      {features.map((item, index) => (
        <div key={index} style={{
          backgroundColor: '#fff',
          padding: '15px',
          borderRadius: '8px',
          textAlign: 'center',
          boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '24px' }}>{item.icon}</div>
          <div style={{ marginTop: '5px', fontSize: '14px' }}>{item.label}</div>
        </div>
      ))}
    </div>
  );
};

export default FeatureGrid;
