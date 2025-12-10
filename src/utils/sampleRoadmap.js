// Встроенный пример roadmap
export const sampleRoadmap = {
  "title": "Изучение React с нуля до PRO",
  "description": "Полный путь от основ JSX до продвинутых концепций React",
  "items": [
    {
      "id": "1",
      "title": "Основы JSX",
      "description": "Изучение синтаксиса JSX, создание элементов, выражения в JSX, атрибуты.",
      "links": [
        {
          "title": "Официальная документация по JSX",
          "url": "https://reactjs.org/docs/introducing-jsx.html"
        }
      ],
      "status": "not-started",
      "note": "",
      "dueDate": ""
    },
    {
      "id": "2",
      "title": "Компоненты и Props",
      "description": "Создание функциональных и классовых компонентов, передача props.",
      "links": [
        {
          "title": "Документация: Компоненты и Props",
          "url": "https://reactjs.org/docs/components-and-props.html"
        }
      ],
      "status": "in-progress",
      "note": "Важно понимать разницу между функциональными и классовыми компонентами.",
      "dueDate": "2024-12-15"
    },
    {
      "id": "3",
      "title": "Состояние (State) и useState",
      "description": "Использование хука useState для управления состоянием.",
      "links": [
        {
          "title": "Документация useState",
          "url": "https://reactjs.org/docs/hooks-state.html"
        }
      ],
      "status": "completed",
      "note": "Хук useState - основа управления состоянием.",
      "dueDate": "2024-12-10"
    },
    {
      "id": "4",
      "title": "Обработка событий",
      "description": "События в React, синтетические события, обработчики.",
      "links": [],
      "status": "not-started",
      "note": "",
      "dueDate": "2024-12-20"
    },
    {
      "id": "5",
      "title": "React Router v6",
      "description": "Настройка маршрутизации в SPA-приложениях.",
      "links": [],
      "status": "in-progress",
      "note": "Сейчас изучаю динамические маршруты.",
      "dueDate": "2024-12-30"
    }
  ]
};

// Экспортируем также как строку для быстрого копирования
export const sampleRoadmapString = JSON.stringify(sampleRoadmap, null, 2);
