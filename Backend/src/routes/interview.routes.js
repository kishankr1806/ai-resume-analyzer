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

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report based on the interviewId provided by the user
 * @access private
 */

interviewRouter.get('/report/:interviewId',authMiddleware.authUser,interviewController.getInterviewReportController);  

/**
 * @route GET /api/interview/
 * @description get all interview reports of the user
 * @access private
 */
interviewRouter.get('/',authMiddleware.authUser,interviewController.getAllInterviewReportsController);
 

export default interviewRouter;