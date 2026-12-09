/**
 * Application entry point.
 * Libraries:
 * - react / react-dom: Core UI library (React 19) for rendering the component tree.
 * - @fontsource-variable/outfit: Premium geometric luxury brand display font for headlines.
 * - @fontsource-variable/plus-jakarta-sans: Crisp, airy editorial sans-serif for body & UI.
 * - @fontsource-variable/jetbrains-mono: Precision monospace for telemetry, coordinates & metrics.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/outfit';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
