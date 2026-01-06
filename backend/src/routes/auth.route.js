import express from 'express';
import UserController from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/user-register', UserController.registerUser);
router.post('/user-login', UserController.loginUser);
router.post('/user-logout', UserController.logoutUser);

router.get('/single-user', authMiddleware, UserController.getSingleUser);
router.get('/all-users', authMiddleware, UserController.getAllUsers);
router.put('/update-user', authMiddleware, UserController.updateUser);
router.delete('/delete-user', authMiddleware, UserController.deleteUser);

export default router;
