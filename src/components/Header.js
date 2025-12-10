import React from 'react';
import ProgressBar from './ProgressBar';
import { handleFileUpload, exportRoadmap, loadSampleRoadmap, createSampleFile } from '../utils/fileHandlers';

const Header = ({ progress, roadmap, setRoadmap }) => {
  const handleImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      handleFileUpload(file, setRoadmap);
    }
    event.target.value = '';
  };

  React.useEffect(() => {
    const saved = localStorage.getItem('currentRoadmap');
    if (saved) {
      try {
        setRoadmap(JSON.parse(saved));
      } catch (e) {
        console.error('Ошибка загрузки из localStorage:', e);
      }
    }
  }, [setRoadmap]);

  return (
    <header>
      <div>
        <h1>Самый крутой персональный трекер технологий 😎🤏</h1>
        <p style={{ color: '#888' }}>
          {roadmap ? `Текущий: "${roadmap.title}"` : 'Загрузите roadmap для начала работы'}
        </p>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <ProgressBar progress={progress} />
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => loadSampleRoadmap(setRoadmap)}
            className="file-input"
            style={{ background: '#fd97a8ff' }}
          >
            📚 Пример
          </button>
          
          <button 
            onClick={createSampleFile}
            className="file-input"
            style={{ background: '#7de57dff' }}
          >
            ⬇️ Скачать JSON
          </button>
          
          <label className="file-input">
            📁 Импорт
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: 'none' }}
            />
          </label>
          
          <button 
            onClick={() => exportRoadmap(roadmap)}
            className="file-input"
            disabled={!roadmap}
            style={{ 
              background: roadmap ? '#4CAF50' : '#CCC',
              cursor: roadmap ? 'pointer' : 'not-allowed'
            }}
          >
            💾 Экспорт
          </button>
          
          {roadmap && (
            <button 
              onClick={() => {
                if (window.confirm('Очистить roadmap?')) {
                  setRoadmap(null);
                  localStorage.removeItem('currentRoadmap');
                }
              }}
              className="file-input"
              style={{ background: '#FF6B6B' }}
            >
              🗑️ Очистить
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
