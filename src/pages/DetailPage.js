import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const DetailPage = ({ roadmap, updateItem }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const item = roadmap?.items.find(item => item.id === id);

  useEffect(() => {
    if (item) {
      setNote(item.note || '');
      setDueDate(item.dueDate || '');
    }
  }, [item]);

  const handleSave = () => {
    if (!item) return;
    
    setIsSaving(true);
    updateItem(id, { note, dueDate });
    
    setTimeout(() => {
      setIsSaving(false);
      alert('Заметки и дата сохранены!');
    }, 500);
  };

  const handleStatusChange = (status) => {
    if (!item) return;
    updateItem(id, { status });
  };

  const getStatusConfig = (status) => {
    const configs = {
      'not-started': {
        text: 'Не начат',
        color: '#BDBDBD',
        bg: '#F5F5F5'
      },
      'in-progress': {
        text: 'В работе',
        color: '#FFD700',
        bg: '#FFF9C4'
      },
      'completed': {
        text: 'Выполнено',
        color: '#4CAF50',
        bg: '#E8F5E8'
      }
    };
    return configs[status] || configs['not-started'];
  };

  if (!item) {
    return (
      <div className="error">
        <h3>Элемент не найден</h3>
        <p>Возможно, roadmap не загружен или элемент удален</p>
        <button onClick={() => navigate('/')} className="back-button">
          Вернуться на главную
        </button>
      </div>
    );
  }

  const statusConfig = getStatusConfig(item.status);

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← Назад к списку
      </button>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h1 style={{ marginBottom: '15px', color: '#FF69B4' }}>{item.title}</h1>
          
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 20px',
            background: statusConfig.bg,
            border: `2px solid ${statusConfig.color}`,
            borderRadius: '20px',
            color: statusConfig.color,
            fontWeight: '600',
            fontSize: '16px'
          }}>
            <span>●</span>
            <span>{statusConfig.text}</span>
          </div>
        </div>
        
        <div style={{ 
          textAlign: 'right',
          background: '#FFE4E9',
          padding: '15px',
          borderRadius: '15px',
          minWidth: '200px'
        }}>
          <div style={{ fontSize: '14px', color: '#888', marginBottom: '5px' }}>
            Дата создания: {new Date().toLocaleDateString()}
          </div>
          {item.dueDate && (
            <div style={{ fontSize: '14px', color: '#FF69B4', fontWeight: 'bold' }}>
              📅 Дедлайн: {new Date(item.dueDate).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>

      <div style={{ 
        margin: '30px 0', 
        padding: '25px', 
        background: '#FFF9FB', 
        borderRadius: '15px',
        border: '2px solid #FFD1DC'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#5D5D5D' }}>Описание темы</h3>
        <p style={{ lineHeight: '1.7', fontSize: '16px', color: '#666' }}>{item.description}</p>
      </div>

      {item.links && item.links.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px', color: '#5D5D5D' }}>📚 Полезные ресурсы</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {item.links.map((link, index) => (
              <a 
                key={index}
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '12px 15px',
                  background: 'white',
                  border: '2px solid #FFD1DC',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  color: '#FF69B4',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#FFE4E9';
                  e.target.style.borderColor = '#FF69B4';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.borderColor = '#FFD1DC';
                }}
              >
                <div style={{ fontWeight: '500' }}>{link.title}</div>
                <div style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>
                  {link.url}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="notes-section">
        <h3 style={{ marginBottom: '20px', color: '#FF69B4' }}>✏️ Мои заметки</h3>
        <textarea
          className="notes-textarea"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Добавьте свои заметки по этой теме: конспект, полезные команды, ссылки на решенные задачи, личные мысли..."
          rows={6}
        />
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '25px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#5D5D5D' }}>
              📅 Планируемая дата завершения:
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={{ 
                padding: '12px',
                border: '2px solid #FFB6C1',
                borderRadius: '10px',
                fontSize: '16px',
                background: 'white',
                color: '#5D5D5D'
              }}
            />
          </div>
          
          <button 
            onClick={handleSave} 
            className="btn-save"
            disabled={isSaving}
            style={{ 
              opacity: isSaving ? 0.7 : 1,
              padding: '15px 40px',
              fontSize: '16px'
            }}
          >
            {isSaving ? 'Сохранение...' : '💾 Сохранить заметки и дату'}
          </button>
        </div>
      </div>

      <div style={{ 
        marginTop: '40px', 
        padding: '30px', 
        background: '#FFF9FB', 
        borderRadius: '20px',
        border: '2px solid #FFB6C1'
      }}>
        <h3 style={{ marginBottom: '20px', color: '#5D5D5D' }}>🔄 Изменить статус</h3>
        <p style={{ marginBottom: '20px', color: '#888' }}>
          Отметьте прогресс изучения этой темы:
        </p>
        
        <div className="status-controls">
          <button 
            onClick={() => handleStatusChange('not-started')}
            className="status-btn"
          >
            ○ Не начат
          </button>
          <button 
            onClick={() => handleStatusChange('in-progress')}
            className="status-btn"
          >
            🔄 В работе
          </button>
          <button 
            onClick={() => handleStatusChange('completed')}
            className="status-btn"
          >
            ✅ Выполнено
          </button>
        </div>
        
        <div style={{ 
          marginTop: '15px', 
          fontSize: '14px', 
          color: '#888',
          textAlign: 'center' 
        }}>
          Статус обновится автоматически и повлияет на общий прогресс
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
