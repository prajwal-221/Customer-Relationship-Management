export const crmApiConfig = {
  baseURL: process.env.CRM_BASE_URL_API || 'http://localhost:4000/api',
  email: process.env.CRM_EMAIL || 'admin@admin.com',
  password: process.env.CRM_PASSWORD || 'admin123',
  signInEndpoint: process.env.CRM_SIGN_IN_ENDPOINT || '/login',
};

export const getCrmApiUrl = (endpoint: string): string => {
  const baseUrl = crmApiConfig.baseURL.replace(/\/+$/, '');
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${baseUrl}${cleanEndpoint}`;
};
