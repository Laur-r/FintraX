import { Router } from 'express';
import UsuarioController from '../controllers/UsuarioController.js';
import { verificarToken } from '../middleware/Autenticacion.js';
import uploadAvatar from '../middleware/uploadAvatar.js';


const router = Router();


// Rutas públicas
router.post('/registro', UsuarioController.crearUsuario);
router.post('/login', UsuarioController.loginUsuario);


// Recuperación de contraseña
router.post('/forgot-password', UsuarioController.solicitarRecuperacion);
router.get('/validate-token/:token', UsuarioController.validarToken);
router.post('/reset-password', UsuarioController.restablecerPassword);


// Rutas protegidas
router.get('/perfil', verificarToken, UsuarioController.obtenerUsuario);
router.put('/perfil', verificarToken, UsuarioController.actualizarPerfil);
router.put('/cambiar-password', verificarToken, UsuarioController.cambiarPassword);


// Nueva ruta para avatar (multipart/form-data)
router.put('/perfil/avatar', verificarToken, uploadAvatar.single('avatar'), UsuarioController.actualizarAvatar);


export default router;