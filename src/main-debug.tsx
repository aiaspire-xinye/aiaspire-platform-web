import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppDebug from './AppDebug.tsx'

console.log('React app is starting...');

const rootElement = document.getElementById('root');
if (rootElement) {
  console.log('Root element found, rendering React app...');
  createRoot(rootElement).render(
    <StrictMode>
      <AppDebug />
    </StrictMode>,
  );
} else {
  console.error('Root element not found!');
}