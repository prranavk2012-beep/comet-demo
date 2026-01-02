import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from '../config/swagger';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import issueRoutes from './issue.routes';
import authorityRoutes from './authority.routes';

const router = Router();

// API Documentation
router.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Route groups
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/issues', issueRoutes);
router.use('/authorities', authorityRoutes);

export default router;
