import home from './content/home.json';

export function c(key, fallback = '') {
  return home.values[key] ?? fallback;
}

export const CV_HREF = '/Michael_Eddleston_CV.pdf';
