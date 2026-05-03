// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

async function activarlaboratorio() {
  // AÑADIMOS: !window.Cypress para que el laboratorio no se active durante los tests
  if (process.env.NODE_ENV === 'development' && !window.Cypress) { 
    const { worker } = require('./mocks/browser');
    
    await worker.start({
      onUnhandledRequest: 'bypass', 
    });
  }
}

activarlaboratorio().then(() => {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});