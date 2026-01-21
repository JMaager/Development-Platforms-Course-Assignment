import { Request, Response } from 'express';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';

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
