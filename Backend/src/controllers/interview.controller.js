import { PDFParse } from 'pdf-parse';
import { generateInterviewReport, generateResumePDF } from '../Services/ai.service.js';
import pool from '../config/database.js';


/**
 * @description Controller to generate interview report based on the job description and resume pdf and self-description provided by the user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Object} - JSON response with the generated interview report or error message
 */
const generateInterviewReportController = async (req, res) => {
    const resumeFile = req.file;
    if (!resumeFile) {
        return res.status(400).json({ error: "Resume file is required" });
    }
    const parser = new PDFParse({ data: resumeFile.buffer });
    try {
        const result = await parser.getText();
        const resumeContent = result.text;

        console.log(resumeContent);
        const { selfDescription, jobDescription } = req.body;
        if (!selfDescription || !jobDescription) {
            return res.status(400).json({ error: "Self-description and job description are required" });
        }
        const interviewReport = await generateInterviewReport({
            resume: resumeContent,
            selfDescription,
            jobDescription,
        });
        const insertQuery = `
            insert into interview_reports(
                user_id,
                title,
                resume,
                self_description,
                job_description,
                match_score,
                technical_questions,
                behavioral_questions,
                skill_gaps,
                preparation_plan    
            )
            values($1,$2,$3,$4,$5,$6,$7::jsonb,$8::jsonb,$9::jsonb,$10::jsonb) returning *;
        `;
        const title = `Interview Report - ${jobDescription.slice(0, 50)}`;
        const insertResult = await pool.query(insertQuery, [
            req.user.id,
            title,
            resumeContent,
            selfDescription,
            jobDescription,
            interviewReport.matchScore,
            JSON.stringify(interviewReport.technicalQuestions ?? []),
            JSON.stringify(interviewReport.behaviouralQuestions ?? []),
            JSON.stringify(interviewReport.skillGaps ?? []),
            JSON.stringify(interviewReport.preparationPlan ?? [])
        ]);
        const savedReport = insertResult.rows[0];
        res.status(201).json({ message: "Interview report generated successfully", interviewReport: savedReport });
    } catch (error) {
        console.error("Error generating interview report:", error);
        res.status(500).json({ error: "Failed to generate interview report" });
    } finally {
        await parser.destroy();
    }
}
/**
* @description Controller to get interview report based on the interviewId provided by the user
 */
const getInterviewReportController = async (req, res) => {
    const { interviewId } = req.params;
    try {
        const interviewReportQuery = `
            select * from interview_reports where id = $1 and user_id = $2;
        `;
        const result = await pool.query(interviewReportQuery, [interviewId, req.user.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Interview report not found" });
        }
        res.status(200).json({ interviewReport: result.rows[0] });
    } catch (error) {
        console.error("Error fetching interview report:", error);
        res.status(500).json({ error: "Failed to fetch interview report" });
    }
}
/**
 * @description Controller to get all interview reports of the user
 */
const getAllInterviewReportsController = async (req, res) => {
    try {
        const interviewReportsQuery = `
      SELECT id, title, match_score, created_at
      FROM interview_reports
      WHERE user_id = $1
      ORDER BY created_at DESC;
    `;
        const result = await pool.query(interviewReportsQuery, [req.user.id]);
        res.status(200).json({ interviewReports: result.rows });
    } catch (error) {
        console.error("Error fetching interview reports:", error);
        res.status(500).json({ error: "Failed to fetch interview reports" });
    }
};
/**
 * @description Controller to generate resume PDF based on the self-description and job description provided and resume content extracted from the uploaded PDF file
 */
const generateResumePDFController = async (req, res) => {
    const { interviewId } = req.params;
    const query = `SELECT * FROM interview_reports WHERE id = $1 AND user_id = $2;`;

    try {
        const result = await pool.query(query, [interviewId, req.user.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Interview report not found" });
        }

        const { self_description, resume, job_description } = result.rows[0];

        const pdfBuffer = await generateResumePDF({
            selfDescription: self_description,
            resume,
            jobDescription: job_description,
        });

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `attachment; filename="resume-${interviewId}.pdf"`);
       
        res.send(Buffer.from(pdfBuffer));
    } catch (error) {
        console.error("Error generating resume PDF:", error);
        res.status(500).json({ error: "Failed to generate resume PDF" });
    }
};
export default { generateInterviewReportController, getInterviewReportController, getAllInterviewReportsController, generateResumePDFController };