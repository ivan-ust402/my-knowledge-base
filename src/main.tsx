import { createRoot } from 'react-dom/client';

import App from './App.tsx';

// Игнорируем все предупреждения от библиотеки antd
if (import.meta.env.DEV) {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('[antd')) {
      return;
    }
    originalWarn(...args)
  }

  const originalError = console.error;
  console.error = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('[antd')) {
      return;
    }
    originalError(...args);
  }
}

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
createRoot(document.getElementById('root')!).render(<App />);
