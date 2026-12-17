import { Router } from 'express';
import { register, login, getMe, logout, updateProfile, uploadProfilePicture } from '../controllers/auth.controller';
import { authenticate } from '../middlewares/auth';
import { uploadImage } from '../middlewares/upload';
import { validateLogin, validateRegister } from '../validators/auth';

const router = Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, getMe);
router.put('/profile', authenticate, updateProfile);
router.post('/profile/picture', authenticate, uploadImage.single('avatar'), uploadProfilePicture);

export default router;
