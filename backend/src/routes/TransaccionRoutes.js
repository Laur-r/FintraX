import express from 'express';
import TransaccionController from '../controllers/TransaccionController.js';

const router = express.Router();

// ✅ Pon esta primero
router.get('/dashboard/:usuarioDocumento', TransaccionController.obtenerResumenDashboard);

// Luego las demás
router.get('/:usuarioDocumento/:tipo', TransaccionController.obtenerPorUsuarioYTipo);
router.post('/', TransaccionController.crear);
router.put('/:id', TransaccionController.actualizar);
router.delete('/:id', TransaccionController.eliminar);

export default router;
