import express from 'express';
import { createServer } from 'http';

const app = express();
const httpServer = createServer(app);

app.use(express.json());

// Routes Placeholder
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'AI Codebase Assistant Backend' });
});

const PORT = process.env.PORT || 4000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
});
