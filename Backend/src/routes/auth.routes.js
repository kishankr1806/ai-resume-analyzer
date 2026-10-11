import express from 'express';
import {registerUserController,loginUserController} from '../controllers/auth.controller.js';

const authRouter = express.Router();
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post('/register',registerUserController);

/**
 * @route POST /api/auth/login
 * @description Login a user
 * @access Public
 */
authRouter.post('/login',loginUserController);
 
export default authRouter;