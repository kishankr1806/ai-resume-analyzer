import express from 'express';
import {registerUserController,loginUserController,logoutUserController, getMeController} from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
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
/**
 * @route GET /api/auth/logout
 * @description Logout a user(clear jwt token from cookies and blacklist the token)     
 * @access Public
 */
authRouter.get('/logout',logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @description Get the currently logged in user details 
 * @access Private
 */

authRouter.get('/get-me',authMiddleware.authUser,getMeController)

export default authRouter;