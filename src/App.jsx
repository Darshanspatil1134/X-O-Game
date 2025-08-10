import React, { useEffect, useState } from 'react';
import './App.css';
import Board from './components/Board';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : '';
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>
      <h1 className='text-6xl'>Game (X and O)</h1><br />
      <button className="toggle-btn bg-amber-200" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
      <Board />
    </div>
  );
}

export default App;