import {Router} from 'express'
import registerController from '../controllers/auth/register.controller';
import meController from '../controllers/auth/me.controller';
import loginController from '../controllers/auth/login.controller';

const authRouter = Router();

authRouter.post('/register', registerController);

authRouter.post('/login', loginController);

authRouter.post('/me', meController);


export default authRouter;