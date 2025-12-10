import React from 'react';
import { useNavigate } from 'react-router-dom';

const RoadmapCard = ({ item }) => {
  const navigate = useNavigate();
  
  const getStatusClass = (status) => {
    switch(status) {
      case 'in-progress': return 'status-in-progress';
      case 'completed': return 'status-completed';
      default: return 'status-not-started';
    }
  };

  const getStatusText = (status) => {
    const texts = {
      'not-started': 'Не начат',
      'in-progress': 'В работе',
      'completed': 'Выполнено'
    };
    return texts[status] || 'Не начат';
  };

  const getDueDateInfo = (dueDate) => {
    if (!dueDate) return null;
    
    const today = new Date();
    const due = new Date(dueDate);
    const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: 'Просрочено', color: '#FF6B6B', icon: '⚠️' };
    } else if (diffDays <= 3) {
      return { text: `Скоро дедлайн (${diffDays} дн.)`, color: '#FFA500', icon: '⏰' };
    } else {
      return { text: `До: ${due.toLocaleDateString()}`, color: '#888', icon: '📅' };
    }
  };

  const dueDateInfo = getDueDateInfo(item.dueDate);

  return (
    <div 
      className={`roadmap-card ${getStatusClass(item.status)}`}
      onClick={() => navigate(`/item/${item.id}`)}
    >
      <div className="status-badge">
        {getStatusText(item.status)}
      </div>
      
      <h3>{item.title}</h3>
      
      <p style={{ margin: '10px 0 15px 0', color: '#888', fontSize: '14px' }}>
        {item.description?.substring(0, 120)}...
      </p>
      
      {dueDateInfo && (
        <div style={{ 
          marginTop: '10px', 
          fontSize: '12px', 
          color: dueDateInfo.color,
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}>
          <span>{dueDateInfo.icon}</span>
          <span>{dueDateInfo.text}</span>
        </div>
      )}
      
      {item.note && (
        <div style={{
          marginTop: '10px',
          padding: '8px',
          background: '#FFE4E9',
          borderRadius: '8px',
          fontSize: '12px',
          color: '#FF69B4',
          borderLeft: '3px solid #FF69B4'
        }}>
          <strong>📝 Заметка:</strong> {item.note.substring(0, 60)}...
        </div>
      )}
      
      <div style={{
        marginTop: '15px',
        paddingTop: '10px',
        borderTop: '1px solid #FFD1DC',
        fontSize: '12px',
        color: '#AAA',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span>ID: {item.id}</span>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/item/${item.id}`);
          }}
          style={{
            background: 'transparent',
            border: '1px solid #FFB6C1',
            color: '#FF69B4',
            padding: '5px 15px',
            borderRadius: '15px',
            fontSize: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => {
            e.target.style.background = '#FFB6C1';
            e.target.style.color = 'white';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = '#FF69B4';
          }}
        >
          Подробнее →
        </button>
      </div>
    </div>
  );
};

export default RoadmapCard;
