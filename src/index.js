// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

async function activarlaboratorio() {
  if (process.env.NODE_ENV === 'development') {
    const { worker } = require('./mocks/browser');
    // el await asegura que el laboratorio este listo antes de recibir al paciente
    await worker.start({
      onUnhandledRequest: 'bypass', // si no conoces la muestra, dejala pasar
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