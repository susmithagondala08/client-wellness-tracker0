import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Patch console to filter out benign Vite HMR logs (HMR is disabled in AI Studio to prevent rendering interference)
const originalLog = console.log;
const originalDebug = console.debug;
const originalWarn = console.warn;
const originalError = console.error;

console.log = (...args: any[]) => {
  if (args[0] && typeof args[0] === 'string' && (args[0].includes('[vite]') || args[0].includes('connecting...'))) {
    return;
  }
  originalLog(...args);
};

console.debug = (...args: any[]) => {
  if (args[0] && typeof args[0] === 'string' && (args[0].includes('[vite]') || args[0].includes('connecting...'))) {
    return;
  }
  originalDebug(...args);
};

console.warn = (...args: any[]) => {
  if (args[0] && typeof args[0] === 'string' && (args[0].includes('[vite]') || args[0].includes('connecting...'))) {
    return;
  }
  originalWarn(...args);
};

console.error = (...args: any[]) => {
  if (args[0] && typeof args[0] === 'string' && (args[0].includes('[vite]') || args[0].includes('WebSocket') || args[0].includes('WS connection'))) {
    return;
  }
  originalError(...args);
};

// Log connection start
console.log('CONNECTED');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Log when the initial build render has completed successfully
console.log('Build Render End');
