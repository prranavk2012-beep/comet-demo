import { Router } from 'express';
import {
  getAuthorities,
  getAuthorityById,
  getAuthorityIssues
} from '../controllers/authority.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getAuthorities);
router.get('/:id', getAuthorityById);
router.get('/:id/issues', getAuthorityIssues);

// Protected routes
router.use(authenticate);

export default router;
