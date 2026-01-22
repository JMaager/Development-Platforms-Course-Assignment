import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import articleRoutes from './routes/articleRoutes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/auth', authRoutes);
app.use('/articles', articleRoutes);

// Test endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: 'News Platform API',
    endpoints: {
      register: 'POST /auth/register',
      login: 'POST /auth/login',
      getArticles: 'GET /articles',
      createArticle: 'POST /articles (auth required)'
    }
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
