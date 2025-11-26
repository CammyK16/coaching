import type { Env } from 'hono';
import { Hono } from 'hono';
import { RootHtml } from './layout';
import { loadRoutes } from './router';

export const app = new Hono<{ Bindings: Env }>();

app.get('*', RootHtml);

loadRoutes(app);

// Export fetch handler for Supertest compatibility
export const fetchHandler = (req: Request) => app.fetch(req);

export default app;
