import { sampleRoadmap, sampleRoadmapString } from './sampleRoadmap';

export const handleFileUpload = (file, setRoadmap) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const content = event.target.result;
        const roadmapData = JSON.parse(content);
        
        // Валидация
        if (!roadmapData.title || !roadmapData.items) {
          throw new Error('Неверный формат JSON');
        }
        
        const processedData = processRoadmapData(roadmapData);
        localStorage.setItem('currentRoadmap', JSON.stringify(processedData));
        setRoadmap(processedData);
        
        showNotification(`✅ Загружен: "${processedData.title}"`, 'success');
        resolve(processedData);
        
      } catch (error) {
        showNotification(`❌ Ошибка: ${error.message}`, 'error');
        resolve(null);
      }
    };
    
    reader.onerror = () => {
      showNotification('❌ Ошибка чтения файла', 'error');
      resolve(null);
    };
    
    reader.readAsText(file);
  });
};

export const exportRoadmap = (roadmap) => {
  if (!roadmap) return;
  
  const dataStr = JSON.stringify(roadmap, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `roadmap-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
  
  showNotification('💾 Roadmap экспортирован!', 'success');
};

export const loadSampleRoadmap = (setRoadmap) => {
  const processedData = processRoadmapData(sampleRoadmap);
  localStorage.setItem('currentRoadmap', JSON.stringify(processedData));
  setRoadmap(processedData);
  showNotification('📚 Загружен пример roadmap!', 'success');
  return processedData;
};

export const createSampleFile = () => {
  const blob = new Blob([sampleRoadmapString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'example-roadmap.json';
  link.click();
  URL.revokeObjectURL(url);
  
  showNotification('⬇️ Пример JSON скачан!', 'success');
};

// Вспомогательные функции
const processRoadmapData = (data) => ({
  ...data,
  loadedAt: new Date().toISOString(),
  items: data.items.map(item => ({
    ...item,
    id: item.id || String(Math.random()),
    status: item.status || 'not-started',
    note: item.note || '',
    dueDate: item.dueDate || '',
    links: item.links || []
  }))
});

const showNotification = (message, type = 'info') => {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 16px;
    background: ${type === 'success' ? '#FFB6C1' : '#FF69B4'};
    color: white;
    border-radius: 5px;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  `;
  
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 3000);
};
