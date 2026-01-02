import { Response, NextFunction } from 'express';
import { query } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';

export async function createIssue(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { title, description, category_id, location_lat, location_lng, address, location_description } = req.body;
    
    // Handle uploaded images
    const image_urls = req.files ? (req.files as Express.Multer.File[]).map(file => `/uploads/${file.filename}`) : [];

    const result = await query(
      `INSERT INTO issues (title, description, category_id, user_id, location_lat, location_lng, 
                           address, location_description, image_urls)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [title, description, category_id, req.userId, location_lat, location_lng, address, location_description, image_urls]
    );

    const issue = result[0];
    res.status(201).json({
      message: 'Issue created successfully',
      issue,
    });
  } catch (error) {
    next(error);
  }
}

export async function getIssues(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page = 1, limit = 20, status, category_id, user_id, urgency } = req.query;

    let queryStr = `
      SELECT i.*, c.name as category_name, u.first_name as user_first_name, u.last_name as user_last_name
      FROM issues i
      LEFT JOIN categories c ON i.category_id = c.id
      LEFT JOIN users u ON i.user_id = u.id
      WHERE 1=1
    `;
    const params: any[] = [];
    let paramCount = 0;

    if (status) {
      paramCount++;
      queryStr += ` AND i.status = $${paramCount}`;
      params.push(status);
    }
    if (category_id) {
      paramCount++;
      queryStr += ` AND i.category_id = $${paramCount}`;
      params.push(category_id);
    }
    if (user_id) {
      paramCount++;
      queryStr += ` AND i.user_id = $${paramCount}`;
      params.push(user_id);
    }
    if (urgency) {
      paramCount++;
      queryStr += ` AND i.ai_urgency = $${paramCount}`;
      params.push(urgency);
    }

    paramCount++;
    const offset = (Number(page) - 1) * Number(limit);
    queryStr += ` ORDER BY i.created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    params.push(Number(limit), offset);

    const issues = await query(queryStr, params);

    res.json({
      issues,
      pagination: {
        page: Number(page),
        limit: Number(limit),
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getIssueById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    const issues = await query(
      `SELECT i.*, c.name as category_name, u.first_name as user_first_name, u.last_name as user_last_name
       FROM issues i
       LEFT JOIN categories c ON i.category_id = c.id
       LEFT JOIN users u ON i.user_id = u.id
       WHERE i.id = $1`,
      [id]
    );

    if (!issues || issues.length === 0) {
      throw new AppError('Issue not found', 404);
    }

    // Increment view count
    await query('UPDATE issues SET view_count = view_count + 1 WHERE id = $1', [id]);

    res.json({ issue: issues[0] });
  } catch (error) {
    next(error);
  }
}

export async function updateIssue(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const { status, priority, assigned_authority_id, assigned_staff_id } = req.body;

    // Check permissions - user can only update their own issues, authorities can update assigned issues
    const issueCheck = await query('SELECT * FROM issues WHERE id = $1', [id]);
    if (!issueCheck || issueCheck.length === 0) {
      throw new AppError('Issue not found', 404);
    }

    const issue = issueCheck[0];
    if (issue.user_id !== req.userId && req.userRole !== 'authority' && req.userRole !== 'admin') {
      throw new AppError('You do not have permission to update this issue', 403);
    }

    const result = await query(
      `UPDATE issues 
       SET status = COALESCE($1, status),
           priority = COALESCE($2, priority),
           assigned_authority_id = COALESCE($3, assigned_authority_id),
           assigned_staff_id = COALESCE($4, assigned_staff_id),
           updated_at = NOW()
       WHERE id = $5
       RETURNING *`,
      [status, priority, assigned_authority_id, assigned_staff_id, id]
    );

    res.json({
      message: 'Issue updated successfully',
      issue: result[0],
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteIssue(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    const issueCheck = await query('SELECT * FROM issues WHERE id = $1', [id]);
    if (!issueCheck || issueCheck.length === 0) {
      throw new AppError('Issue not found', 404);
    }

    const issue = issueCheck[0];
    if (issue.user_id !== req.userId && req.userRole !== 'admin') {
      throw new AppError('You do not have permission to delete this issue', 403);
    }

    await query('DELETE FROM issues WHERE id = $1', [id]);

    res.json({ message: 'Issue deleted successfully' });
  } catch (error) {
    next(error);
  }
}

export async function upvoteIssue(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    // Check if already upvoted
    const existing = await query(
      'SELECT * FROM issue_upvotes WHERE issue_id = $1 AND user_id = $2',
      [id, req.userId]
    );

    if (existing && existing.length > 0) {
      // Remove upvote
      await query('DELETE FROM issue_upvotes WHERE issue_id = $1 AND user_id = $2', [id, req.userId]);
      await query('UPDATE issues SET upvotes = upvotes - 1 WHERE id = $1', [id]);
      res.json({ message: 'Upvote removed', upvoted: false });
    } else {
      // Add upvote
      await query('INSERT INTO issue_upvotes (issue_id, user_id) VALUES ($1, $2)', [id, req.userId]);
      await query('UPDATE issues SET upvotes = upvotes + 1 WHERE id = $1', [id]);
      res.json({ message: 'Issue upvoted', upvoted: true });
    }
  } catch (error) {
    next(error);
  }
}

export async function addComment(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const { content, parent_id } = req.body;

    const result = await query(
      `INSERT INTO comments (issue_id, user_id, content, parent_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [id, req.userId, content, parent_id]
    );

    res.status(201).json({
      message: 'Comment added successfully',
      comment: result[0],
    });
  } catch (error) {
    next(error);
  }
}

export async function getComments(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    const comments = await query(
      `SELECT c.*, u.first_name, u.last_name, u.avatar_url
       FROM comments c
       LEFT JOIN users u ON c.user_id = u.id
       WHERE c.issue_id = $1
       ORDER BY c.created_at ASC`,
      [id]
    );

    res.json({ comments });
  } catch (error) {
    next(error);
  }
}

export async function addUpdate(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const image_urls = req.files ? (req.files as Express.Multer.File[]).map(file => `/uploads/${file.filename}`) : [];

    const result = await query(
      `INSERT INTO issue_updates (issue_id, user_id, title, description, status, image_urls)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [id, req.userId, title, description, status, image_urls]
    );

    // Update issue status if provided
    if (status) {
      await query('UPDATE issues SET status = $1 WHERE id = $2', [status, id]);
    }

    res.status(201).json({
      message: 'Update added successfully',
      update: result[0],
    });
  } catch (error) {
    next(error);
  }
}
