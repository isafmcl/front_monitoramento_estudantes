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
    background: linear-gradient(135deg, #E0E7FF 0%, #F0F9FF 50%, #EDE9FE 100%);
  }
  #root {
    display: flex;
    flex-direction: column;
  }
  input, textarea {
    outline: none;
  }
  * {
    box-sizing: border-box;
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
