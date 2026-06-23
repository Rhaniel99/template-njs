import { Router } from 'express';
import authMiddleware from '#middleware/auth';
import * as controller from './auth.controller.js';
import { validateLogin } from './auth.validators.js';

const router = Router();

router.post('/login', validateLogin, controller.login);
router.post('/logout', authMiddleware, controller.logout);
router.get('/me', authMiddleware, controller.me);

export default router;