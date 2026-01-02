import { Response, NextFunction } from 'express';
import { query } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';
import bcrypt from 'bcrypt';

export async function getUsers(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page = 1, limit = 20, role, search } = req.query;

    let queryStr = 'SELECT id, email, first_name, last_name, role, is_active, created_at FROM users WHERE 1=1';
    const params: any[] = [];
    let paramCount = 0;

    if (role) {
      paramCount++;
      queryStr += ` AND role = $${paramCount}`;
      params.push(role);
    }

    if (search) {
      paramCount++;
      queryStr += ` AND (first_name ILIKE $${paramCount} OR last_name ILIKE $${paramCount} OR email ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    paramCount++;
    const offset = (Number(page) - 1) * Number(limit);
    queryStr += ` ORDER BY created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    params.push(Number(limit), offset);

    const users = await query(queryStr, params);

    // Get total count
    const countQuery = queryStr.replace(/SELECT.*FROM/, 'SELECT COUNT(*) FROM').replace(/ORDER BY.*/, '');
    const countParams = params.slice(0, -2);
    const countResult = await query(countQuery, countParams);
    const total = parseInt(countResult[0].count);

    res.json({
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    const users = await query(
      `SELECT id, email, first_name, last_name, phone, role, 
              email_verified, avatar_url, address, created_at
       FROM users WHERE id = $1`,
      [id]
    );

    if (!users || users.length === 0) {
      throw new AppError('User not found', 404);
    }

    const user = users[0];
    res.json({
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      phone: user.phone,
      role: user.role,
      emailVerified: user.email_verified,
      avatarUrl: user.avatar_url,
      address: user.address,
      createdAt: user.created_at,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateUser(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const { first_name, last_name, phone, address, avatar_url, password } = req.body;

    // Check permissions
    if (req.userId !== id && req.userRole !== 'admin') {
      throw new AppError('You can only update your own profile', 403);
    }

    let updates: string[] = [];
    const params: any[] = [];
    let paramCount = 0;

    if (first_name) {
      paramCount++;
      updates.push(`first_name = $${paramCount}`);
      params.push(first_name);
    }
    if (last_name) {
      paramCount++;
      updates.push(`last_name = $${paramCount}`);
      params.push(last_name);
    }
    if (phone) {
      paramCount++;
      updates.push(`phone = $${paramCount}`);
      params.push(phone);
    }
    if (address) {
      paramCount++;
      updates.push(`address = $${paramCount}`);
      params.push(address);
    }
    if (avatar_url) {
      paramCount++;
      updates.push(`avatar_url = $${paramCount}`);
      params.push(avatar_url);
    }
    if (password) {
      paramCount++;
      const password_hash = await bcrypt.hash(password, 10);
      updates.push(`password_hash = $${paramCount}`);
      params.push(password_hash);
    }

    if (updates.length === 0) {
      throw new AppError('No fields to update', 400);
    }

    paramCount++;
    updates.push(`updated_at = NOW()`);
    params.push(id);

    const result = await query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramCount}
       RETURNING id, email, first_name, last_name, role, created_at`,
      params
    );

    if (!result || result.length === 0) {
      throw new AppError('User not found', 404);
    }

    const user = result[0];
    res.json({
      message: 'User updated successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteAccount(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;

    // Check permissions
    if (req.userId !== id && req.userRole !== 'admin') {
      throw new AppError('You can only delete your own account', 403);
    }

    await query('DELETE FROM users WHERE id = $1', [id]);

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    next(error);
  }
}
