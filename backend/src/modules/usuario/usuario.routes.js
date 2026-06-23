import { Router } from 'express';
import authMiddleware from '#middleware/auth';
import * as controller from './usuario.controller.js';
import { validarUsuario, validarId } from './usuario.validators.js';

const router = Router();

router.use(authMiddleware);

router.get('/', controller.listar);
router.get('/:id', validarId, controller.obter);
router.post('/', validarUsuario, controller.criar);
router.put('/:id', validarId, validarUsuario, controller.atualizar);
router.delete('/:id', validarId, controller.excluir);

export default router;