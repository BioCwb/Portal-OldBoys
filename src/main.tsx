import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ClubDataProvider } from './context/ClubDataContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClubDataProvider>
      <App />
    </ClubDataProvider>
  </StrictMode>,
);
