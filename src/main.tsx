import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Enable MSW for API mocking
const ENABLE_MSW = true;

// Initialize MSW
async function enableMocking() {
  if (!ENABLE_MSW) {
    return Promise.resolve();
  }
  
  if (import.meta.env.MODE !== 'development') {
    return Promise.resolve();
  }

  try {
    const { worker } = await import('./mock/browser');
    return worker.start({
      onUnhandledRequest: 'bypass',
    });
  } catch (error) {
    console.warn('MSW initialization skipped:', error);
    return Promise.resolve();
  }
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
