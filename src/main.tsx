import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { StyledEngineProvider } from '@mui/material/styles';
import { Provider } from 'react-redux';
import { App } from './App.tsx';
import { store } from './state/store.ts';
import './styles/app.css';
import './styles/login.css';
import './styles/outline.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <StyledEngineProvider injectFirst>
        <App />
      </StyledEngineProvider>
    </Provider>
  </StrictMode>,
);
