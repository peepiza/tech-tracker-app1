import React from 'react';

const ProgressBar = ({ progress }) => {
  const getProgressMessage = (progress) => {
    if (progress === 0) return 'Начните изучение!';
    if (progress < 30) return 'Неплохое начало!';
    if (progress < 60) return 'Продолжайте в том же духе!';
    if (progress < 90) return 'Вы на финишной прямой!';
    if (progress < 100) return 'Почти закончили!';
    return 'Поздравляем! Все темы изучены! 🎉';
  };

  return (
    <div className="progress-container">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px'
      }}>
        <span style={{ 
          fontSize: '16px',
          color: '#FF69B4',
          fontWeight: '500'
        }}>
          Прогресс: {progress}%
        </span>
        <span style={{
          fontSize: '12px',
          color: '#888',
          fontStyle: 'italic'
        }}>
          {getProgressMessage(progress)}
        </span>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '8px',
        fontSize: '11px',
        color: '#AAA'
      }}>
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
};

export default ProgressBar;
