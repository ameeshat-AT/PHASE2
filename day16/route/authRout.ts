import { Router } from 'express'
import { registerController, loginController } from '../controller/authController'
export const authRouter=Router();
import { authentication } from '../middleware/auth.middleware';
import { getCurrentUserController } from '../controller/authController';
authRouter.post('/register',registerController);
authRouter.post('/login', loginController);
authRouter.get("/me",authentication,getCurrentUserController)