import React from 'react';
import RoadmapCard from '../components/RoadmapCard';

const HomePage = ({ roadmap }) => {
  const getStats = () => {
    if (!roadmap) return null;
    
    const total = roadmap.items.length;
    const completed = roadmap.items.filter(item => item.status === 'completed').length;
    const inProgress = roadmap.items.filter(item => item.status === 'in-progress').length;
    const notStarted = roadmap.items.filter(item => item.status === 'not-started').length;
    
    return { total, completed, inProgress, notStarted };
  };

  const stats = getStats();

  if (!roadmap) {
    return (
      <div className="loading">
        <h3>Загрузите roadmap файл для начала работы</h3>
        <p>Используйте кнопку "Импортировать roadmap" в шапке</p>
        
        <div style={{
          maxWidth: '600px',
          margin: '40px auto',
          padding: '30px',
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 4px 15px rgba(255, 182, 193, 0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>📚</div>
          <h4 style={{ color: '#FF69B4', marginBottom: '15px' }}>Как начать работу:</h4>
          <ul style={{ textAlign: 'left', display: 'inline-block' }}>
            <li style={{ marginBottom: '10px' }}>1. Нажмите "📚 Пример" для быстрого старта</li>
            <li style={{ marginBottom: '10px' }}>2. Или "⬇️ Скачать JSON" чтобы получить шаблон</li>
            <li style={{ marginBottom: '10px' }}>3. Или "📁 Импорт" для загрузки своего файла</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ color: '#FF69B4', marginBottom: '10px' }}>{roadmap.title}</h2>
        <p style={{ color: '#888', maxWidth: '800px', margin: '0 auto' }}>{roadmap.description}</p>
        
        {stats && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            marginTop: '30px',
            flexWrap: 'wrap'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', color: '#FF69B4', fontWeight: 'bold' }}>{stats.total}</div>
              <div style={{ color: '#888', fontSize: '14px' }}>Всего тем</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', color: '#FFD700', fontWeight: 'bold' }}>{stats.inProgress}</div>
              <div style={{ color: '#888', fontSize: '14px' }}>В работе</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', color: '#4CAF50', fontWeight: 'bold' }}>{stats.completed}</div>
              <div style={{ color: '#888', fontSize: '14px' }}>Выполнено</div>
            </div>
          </div>
        )}
      </div>
      
      <div className="roadmap-grid">
        {roadmap.items.map((item) => (
          <RoadmapCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
