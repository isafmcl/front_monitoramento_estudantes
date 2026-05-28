// Proxy /api → backend local (evita CORS no Chrome em dev).

const { getDefaultConfig } = require('expo/metro-config');
const { createProxyMiddleware } = require('http-proxy-middleware');

const config = getDefaultConfig(__dirname);

const API_TARGET = process.env.EXPO_PUBLIC_API_PROXY_TARGET || 'http://127.0.0.1:3000';

config.server = {
  ...config.server,
  enhanceMiddleware: (middleware) => {
    const proxy = createProxyMiddleware({
      target: API_TARGET,
      changeOrigin: true,
    });

    return (req, res, next) => {
      if (req.url?.startsWith('/api')) {
        return proxy(req, res, next);
      }
      return middleware(req, res, next);
    };
  },
};

module.exports = config;
