// Isolated local production benchmark. Never included in the public application router.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { AppProviders } from '@/app/providers/AppProviders';
import FinalSignaturePage from './FinalSignaturePage';
import '@/styles/globals.css';
const root = document.getElementById('root');
if (!root) throw new Error('Missing benchmark root');
createRoot(root).render(
  <StrictMode>
    <AppProviders>
      <BrowserRouter>
        <FinalSignaturePage />
      </BrowserRouter>
    </AppProviders>
  </StrictMode>,
);
