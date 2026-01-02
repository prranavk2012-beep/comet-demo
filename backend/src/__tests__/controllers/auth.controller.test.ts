import { Request, Response, NextFunction } from 'express';
import * as authController from '../../controllers/auth.controller';
import { AppError } from '../../middleware/errorHandler';
import { query } from '../../config/database';

jest.mock('../../config/database');
jest.mock('bcrypt');
jest.mock('jsonwebtoken');

describe('Auth Controller', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    mockReq = {
      body: {},
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    mockNext = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      mockReq.body = {
        email: 'test@example.com',
        password: 'password123',
        first_name: 'John',
        last_name: 'Doe',
      };

      (query as jest.Mock)
        .mockResolvedValueOnce([]) // Check existing user
        .mockResolvedValueOnce([{ id: 'user-1', email: 'test@example.com' }]); // Create user

      await authController.register(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'User registered successfully',
        })
      );
    });

    it('should return error if email already exists', async () => {
      mockReq.body = {
        email: 'existing@example.com',
        password: 'password123',
        first_name: 'John',
        last_name: 'Doe',
      };

      (query as jest.Mock).mockResolvedValueOnce([{ id: 'existing-user' }]);

      await authController.register(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.any(AppError));
    });
  });
});
