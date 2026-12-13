const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const startedAt = Date.now();

const news = [
  { id: 1, title: 'City opens new public library', category: 'Local', author: 'Staff Reporter', publishedAt: '2026-12-10T09:00:00Z', summary: 'The library has 40,000 books and a free study area.' },
  { id: 2, title: 'Tech company launches solar-powered phone', category: 'Technology', author: 'Tech Desk', publishedAt: '2026-12-11T12:30:00Z', summary: 'The phone charges from sunlight and lasts two days.' },
  { id: 3, title: 'National team wins the regional cup', category: 'Sports', author: 'Sports Desk', publishedAt: '2026-12-12T18:45:00Z', summary: 'A late goal settled the final 2-1.' },
  { id: 4, title: 'Rain expected across the coast this weekend', category: 'Weather', author: 'Weather Desk', publishedAt: '2026-12-13T06:15:00Z', summary: 'Light to moderate rain from Saturday morning.' },
];

app.get('/', (req, res) => {
  res.json({ name: 'test-express-server', routes: ['/health', '/news', '/news/:id', '/version', '/about'] });
});

app.get('/health', (req, res) => {
  const mem = process.memoryUsage();
  res.json({
    status: 'ok',
    uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
    node: process.version,
    memoryMB: Math.round(mem.rss / 1048576),
  });
});

app.get('/news', (req, res) => {
  res.json({ count: news.length, news });
});

app.get('/news/:id', (req, res) => {
  const item = news.find((n) => n.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'News not found' });
  res.json(item);
});

app.get('/version', (req, res) => {
  res.json({ version: '1.1.2', deployedVia: 'GitHub push → Livera Server auto-deploy' });
});

app.get('/about', (req, res) => {
  res.json({
    name: 'Test Express Server',
    description: 'A small demo API used to test GitHub push-to-deploy on Livera Server.',
    owner: 'Adam Finastra',
    hostedOn: 'Livera Server',
    features: ['Auto-deploy on every push to dev', 'HTTPS with a free Let’s Encrypt certificate', 'Health check at /health'],
    contact: 'Use the Livera Server portal to manage this app.',
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
