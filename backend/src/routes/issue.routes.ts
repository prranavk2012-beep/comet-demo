import { Router } from 'express';
import {
  createIssue,
  getIssues,
  getIssueById,
  updateIssue,
  deleteIssue,
  upvoteIssue,
  addComment,
  getComments,
  addUpdate
} from '../controllers/issue.controller';
import { authenticate, authorize } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

// Public routes
router.get('/', getIssues);
router.get('/:id', getIssueById);
router.get('/:id/comments', getComments);

// Protected routes
router.post('/', authenticate, upload.array('images', 5), createIssue);
router.patch('/:id', authenticate, updateIssue);
router.delete('/:id', authenticate, deleteIssue);
router.post('/:id/upvote', authenticate, upvoteIssue);
router.post('/:id/comments', authenticate, addComment);
router.post('/:id/updates', authenticate, upload.array('images', 5), addUpdate);

export default router;
