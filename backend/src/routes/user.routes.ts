import { Router } from 'express';
import { 
  getUsers, 
  getUserById, 
  updateUser, 
  deleteAccount 
} from '../controllers/user.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Admin only
router.get('/', authorize('admin'), getUsers);
router.get('/:id', getUserById);
router.patch('/:id', updateUser);
router.delete('/:id', deleteAccount);

export default router;
