import { Router } from 'express';
import { getAllArticles, createArticle } from '../controllers/articleController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/', getAllArticles);
router.post('/', authenticateToken, createArticle);

export default router;
