import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono();

import { dashboardRoutes } from './routes/dashboard';

app.use('*', cors({
  origin: process.env.CORS_ALLOWED_ORIGINS?.split(',') || ['http://localhost:3001'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));

app.get('/health', (c) => c.json({ status: 'ok' }));

app.get('/', (c) => c.text('StatSphere API'));

app.route('/dashboard', dashboardRoutes);

// The default fallback port if the PORT environment variable is not provided
const DEFAULT_PORT = 3000;

export default {
  port: process.env.PORT || DEFAULT_PORT,
  fetch: app.fetch,
};
