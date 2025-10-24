import { Router } from 'express'
import authRouter from './auth.route.js';
import productRouter from './product.route.js';

const mainRouter =  Router();

mainRouter.use('/auth', authRouter)
mainRouter.use('/product', productRouter)
mainRouter.use('/todo', todoRouter)



export default mainRouter;
