import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import '@/styles/globals.css';
const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
// Las etiquetas para compartir solo las necesitan los lectores sin JavaScript.
document.head.querySelectorAll('[data-share]').forEach((tag) => tag.remove());
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
