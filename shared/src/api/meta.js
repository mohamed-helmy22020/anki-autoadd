import { request } from './request.js';

export const metaApi = {
  getConfig() {
    return request('/api/config');
  },

  health() {
    return request('/api/health');
  },
};
