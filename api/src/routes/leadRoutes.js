import express from 'express';
import {
  create,
  dashboard,
  destroy,
  index,
  show,
  update,
  updateStage
} from '../controllers/leadController.js';
import { requireAuth } from '../middleware/auth.js';

export const leadRoutes = express.Router();
export const dashboardRoutes = express.Router();

leadRoutes.use(requireAuth);
leadRoutes.get('/', index);
leadRoutes.post('/', create);
leadRoutes.get('/:id', show);
leadRoutes.put('/:id', update);
leadRoutes.patch('/:id/stage', updateStage);
leadRoutes.delete('/:id', destroy);

dashboardRoutes.get('/', requireAuth, dashboard);
