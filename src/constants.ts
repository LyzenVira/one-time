import 'dotenv/config';

export const constants = {
  APP_ENV: process.env.APP_ENV ?? 'development',
  APP_PORT: process.env.APP_PORT ?? 8080,
  APP_NAME: process.env.APP_NAME ?? 'double_run_development',

  //URLS
  BASE_URL: 'http://localhost:8080',
  FRONTEND_URLS: ['http://localhost:3000'],
};
