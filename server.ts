import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { GET as dashboardGet } from "./src/app/api/dashboard+api";
import { POST as onboardingPost } from "./api/onboarding/route";

const app = new Hono();

app.use('*', cors());

app.get('/api/dashboard', async (c) => {
  try {
    const response = await dashboardGet();
    const data = await response.json();
    return c.json(data, response.status as any);
  } catch (e: any) {
    console.error(e);
    return c.json({ error: { message: e.message || 'Internal Server Error', code: 'SERVER_ERROR' } }, 500);
  }
});

app.post('/api/onboarding', async (c) => {
  try {
    const response = await onboardingPost(c.req.raw);
    const data = await response.json();
    return c.json(data, response.status as any);
  } catch (e: any) {
    console.error(e);
    return c.json({ error: { message: e.message || 'Internal Server Error', code: 'SERVER_ERROR' } }, 500);
  }
});

app.notFound((c) => {
  return c.json({ error: { message: `Not Found: ${c.req.method} ${c.req.path}`, code: 'NOT_FOUND' } }, 404);
});

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
console.log(`Server is running on port ${port}`);

serve({
  fetch: app.fetch,
  port,
});
