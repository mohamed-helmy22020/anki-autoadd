const configuredUrl = process.env.APP_SERVER_URL || 'http://localhost:5011';

export const APP_SERVER_URL = configuredUrl.replace(/\/+$/, '');
