import { Request, Response } from 'express';
import pool from '../config/database';
import { AuthenticatedRequest } from '../types/express';
import { ArticleSubmission } from '../types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { validateRequired, validateMinLength } from '../utils/validation';

export const getAllArticles = async (req: Request, res: Response): Promise<void> => {
  try {
    const [articles] = await pool.query<RowDataPacket[]>(
      `SELECT 
        a.id,
        a.title,
        a.body,
        a.category,
        a.created_at,
        a.submitted_by,
        u.email as submitter_email
      FROM articles a
      JOIN users u ON a.submitted_by = u.id
      ORDER BY a.created_at DESC`
    );

    res.json({ articles });
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createArticle = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    const { title, body, category }: ArticleSubmission = req.body;

    // Validation
    const requiredError = validateRequired({ title, body, category });
    if (requiredError) {
      res.status(400).json({ error: requiredError });
      return;
    }

    const titleError = validateMinLength(title, 3, 'Title');
    if (titleError) {
      res.status(400).json({ error: titleError });
      return;
    }

    const bodyError = validateMinLength(body, 10, 'Body');
    if (bodyError) {
      res.status(400).json({ error: bodyError });
      return;
    }

    const categoryError = validateMinLength(category, 2, 'Category');
    if (categoryError) {
      res.status(400).json({ error: categoryError });
      return;
    }

    // Insert article
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO articles (title, body, category, submitted_by) VALUES (?, ?, ?, ?)',
      [title.trim(), body.trim(), category.trim(), req.user.userId]
    );

    // Fetch created article with submitter info
    const [articles] = await pool.query<RowDataPacket[]>(
      `SELECT 
        a.id,
        a.title,
        a.body,
        a.category,
        a.created_at,
        a.submitted_by,
        u.email as submitter_email
      FROM articles a
      JOIN users u ON a.submitted_by = u.id
      WHERE a.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      message: 'Article created successfully',
      article: articles[0]
    });
  } catch (error) {
    console.error('Error creating article:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
