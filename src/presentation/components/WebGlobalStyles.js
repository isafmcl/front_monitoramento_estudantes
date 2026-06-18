// Estilos globais injetados no documento ao rodar na web.

import { useEffect } from 'react';
import { Platform } from 'react-native';

const CSS = `
  html, body, #root {
    height: 100%;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow: hidden;
    background: linear-gradient(135deg, #E0E7FF 0%, #F8FAFC 50%, #ECFEFF 100%);
  }
  #root {
    display: flex;
    flex-direction: column;
  }
  input, textarea, button, [role="button"] {
    font-family: inherit;
  }
  input:focus-visible, textarea:focus-visible, button:focus-visible, [role="button"]:focus-visible {
    outline: 2px solid #4F46E5;
    outline-offset: 2px;
  }
  * {
    box-sizing: border-box;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export function WebGlobalStyles() {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;

    const style = document.createElement('style');
    style.setAttribute('data-mindtrack', 'global');
    style.textContent = CSS;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return null;
}
