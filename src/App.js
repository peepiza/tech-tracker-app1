import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import './App.css';

function App() {
  const [roadmap, setRoadmap] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (roadmap && roadmap.items) {
      const completed = roadmap.items.filter(item => item.status === 'completed').length;
      const total = roadmap.items.length;
      setProgress(total > 0 ? Math.round((completed / total) * 100) : 0);
    }
  }, [roadmap]);

  const updateItem = (itemId, updatedData) => {
    setRoadmap(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === itemId ? { ...item, ...updatedData } : item
      )
    }));
  };

  return (
    <Router>
      <div className="App">
        <Header progress={progress} roadmap={roadmap} setRoadmap={setRoadmap} />
        <Routes>
          <Route path="/" element={
            <HomePage roadmap={roadmap} />
          } />
          <Route path="/item/:id" element={
            <DetailPage roadmap={roadmap} updateItem={updateItem} />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
