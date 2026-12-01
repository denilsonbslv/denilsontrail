import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import './styles/global.css';
import { MidiaKitPage } from './pages/MidiaKitPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MidiaKitPage />
    <Analytics />
  </StrictMode>
);
