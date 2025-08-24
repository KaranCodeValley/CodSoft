import {Router} from 'express';
import { Login, logout, Register, updateProfile } from '../controllers/user.controller.js';
import isAuthenticated from '../middleware/isAuthenticated.js';
import { singleUpload, optionalFileUpload } from '../middleware/multer.js';

const router = Router();

router.route("/register").post(optionalFileUpload,Register);
router.route("/login").post(Login);
router.route("/logout").get(logout);
router.route("/profile/update").post(isAuthenticated, singleUpload, updateProfile)

export default router;