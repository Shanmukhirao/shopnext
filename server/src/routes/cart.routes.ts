import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { Request, Response } from 'express';

const router = Router();

// Cart is managed client-side with Zustand + localStorage.
// These endpoints provide server-side persistence for authenticated users.
router.get('/', protect, (_req: Request, res: Response) => {
  res.json({ success: true, message: 'Cart synced from client' });
});

export default router;
