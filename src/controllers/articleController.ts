import { Request, Response } from 'express';
import pool from '../config/database';
import { AuthenticatedRequest } from '../types/express';
import { ArticleSubmission } from '../types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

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
    if (!title || !body || !category) {
      res.status(400).json({ error: 'Title, body, and category are required' });
      return;
    }

    if (title.trim().length < 3) {
      res.status(400).json({ error: 'Title must be at least 3 characters long' });
      return;
    }

    if (body.trim().length < 10) {
      res.status(400).json({ error: 'Body must be at least 10 characters long' });
      return;
    }

    if (category.trim().length < 2) {
      res.status(400).json({ error: 'Category must be at least 2 characters long' });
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
