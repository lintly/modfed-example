import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@plainsightai/bbox/style.css';
import '@plainsightai/bbox/fonts.css';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
