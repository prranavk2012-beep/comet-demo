import { Response, NextFunction } from 'express';
import { query } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';

export async function getAuthorities(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { type, jurisdiction } = req.query;

    let queryStr = 'SELECT * FROM authorities WHERE is_active = true';
    const params: any[] = [];
    let paramCount = 0;

    if (type) {
      paramCount++;
      queryStr += ` AND type = $${paramCount}`;
      params.push(type);
    }
    if (jurisdiction) {
      paramCount++;
      queryStr += ` AND jurisdiction = $${paramCount}`;
      params.push(jurisdiction);
    }

    queryStr += ' ORDER BY name ASC';

    const authorities = await query(queryStr, params);
    res.json({ authorities });
  } catch (error) {
    next(error);
  }
}

export async function getAuthorityById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    const authorities = await query(
      'SELECT * FROM authorities WHERE id = $1',
      [id]
    );

    if (!authorities || authorities.length === 0) {
      throw new AppError('Authority not found', 404);
    }

    // Get staff count
    const staffCount = await query(
      'SELECT COUNT(*) as count FROM authority_staff WHERE authority_id = $1',
      [id]
    );

    // Get active issues count
    const issuesCount = await query(
      'SELECT COUNT(*) as count FROM issues WHERE assigned_authority_id = $1 AND status NOT IN (\'resolved\', \'closed\')',
      [id]
    );

    res.json({
      authority: authorities[0],
      stats: {
        staffCount: parseInt(staffCount[0].count),
        activeIssues: parseInt(issuesCount[0].count),
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getAuthorityIssues(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const { page = 1, limit = 20, status } = req.query;

    let queryStr = `
      SELECT i.*, c.name as category_name
      FROM issues i
      LEFT JOIN categories c ON i.category_id = c.id
      WHERE i.assigned_authority_id = $1
    `;
    const params: any[] = [id];
    let paramCount = 1;

    if (status) {
      paramCount++;
      queryStr += ` AND i.status = $${paramCount}`;
      params.push(status);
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
