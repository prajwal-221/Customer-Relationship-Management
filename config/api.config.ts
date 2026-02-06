import { logger } from '@/core/utils/logger';

export const apiConfig = {
  baseURL: process.env.BASE_URL_API || 'http://localhost:4000/api',
  timeout: parseInt(process.env.TIMEOUT || '30000', 10),

  email: process.env.EMAIL || 'admin@admin.com',
  password: process.env.PASSWORD || 'admin123',
  signInEndpoint: process.env.SIGN_IN_ENDPOINT || '/login',

  logLevel: process.env.LOG_LEVEL || 'info',
  enableLogging: process.env.ENABLE_LOGGING === 'true',
};

export const getApiUrl = (endpoint: string): string => {
  const baseUrl = apiConfig.baseURL.endsWith('/')
    ? apiConfig.baseURL.slice(0, -1)
    : apiConfig.baseURL;
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${baseUrl}${cleanEndpoint}`;
};

export const getApiBaseUrl = (): string => {
  logger.debug(`API Base URL: ${apiConfig.baseURL}`);
  return apiConfig.baseURL;
};
