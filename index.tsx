import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * Loads environment variables from a `.env.local` file into `window.process.env`.
 * This allows for secure local configuration without hardcoding values.
 */
const loadEnv = async () => {
  try {
    const response = await fetch('/.env.local');
    if (response.ok) {
      const text = await response.text();
      const env: { [key: string]: string } = {};
      text.split('\n').forEach(line => {
        const trimmedLine = line.trim();
        if (trimmedLine && !trimmedLine.startsWith('#')) {
          // Use regex to split only on the first '=', allowing '=' in values
          const parts = trimmedLine.split(/=(.*)/s);
          const key = parts[0]?.trim();
          // Remove quotes from the value
          const value = parts[1]?.trim().replace(/(^"|"$)|(^'|'$)/g, '');
          if (key) {
            env[key] = value;
          }
        }
      });
      // Ensure window.process and window.process.env exist
      (window as any).process = (window as any).process || {};
      (window as any).process.env = { ...(window as any).process.env, ...env };
    }
  } catch (error) {
    console.warn('Could not load .env.local file. This is expected in production.', error);
  }
};

/**
 * Initializes and renders the React application.
 */
const renderApp = () => {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error("Could not find root element to mount to");
  }

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

/**
 * Main application entry point.
 * It first loads the environment variables and then starts the React app.
 */
const main = async () => {
  await loadEnv();
  renderApp();
};

main();
