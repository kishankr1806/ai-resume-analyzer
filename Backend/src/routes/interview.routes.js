import express from 'express';
const interviewRouter = express.Router();
import authMiddleware from '../middlewares/auth.middleware.js';
import interviewController  from '../controllers/interview.controller.js';
import upload  from '../middlewares/file.middleware.js';
/**
 * @route POST /api/interview/
 * @description generate interview report based on the job description and resume pdf and self-description provided by the user
 * @access private
 */
interviewRouter.post('/',authMiddleware.authUser,upload.single('resume'),interviewController.generateInterviewReportController);

export default interviewRouter;