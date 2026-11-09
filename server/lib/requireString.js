import { HttpError } from './HttpError.js';

export function requireString(value, name) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new HttpError(400, `"${name}" is required.`);
  }
  return value.trim();
}
