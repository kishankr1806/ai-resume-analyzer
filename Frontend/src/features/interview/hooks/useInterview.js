import { generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePDF } from "../services/Interview.api.js";
import { useContext } from "react";
import { InterviewContext } from "../Interview.context.jsx";

export const useInterview = () => {
    const context = useContext(InterviewContext);
    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }
    const { loading, setLoading, report, setReport, reports, setReports } = context;
    const generateReport = async (selfDescription, resumeFile, jobDescription) => {
        setLoading(true);
        let data = null;
        try {
            data = await generateInterviewReport(selfDescription, resumeFile, jobDescription);
            setReport(data.interviewReport);
            return data.interviewReport;
        } catch (error) {
            console.error("Error generating interview report:", error);

        } finally {
            setLoading(false);
        }
    }
    const getReportById = async (interviewId) => {
        setLoading(true);
        let data = null;
        try {
            data = await getInterviewReportById(interviewId);
            setReport(data.interviewReport);
            return data.interviewReport;
        } catch (error) {
            console.error("Error fetching interview report:", error);
        } finally {
            setLoading(false);
        }
    }
    const getReports = async () => {
        setLoading(true);
        let data = null;
        try {
            data = await getAllInterviewReports();
            setReports(data.interviewReports);
            return data.interviewReports;
        } catch (error) {
            console.error("Error fetching interview reports:", error);
        } finally {
            setLoading(false);
        }
    }
    const generateResumePDFReport = async (interviewId) => {
        setLoading(true);
        let data = null;
        try {
            data = await generateResumePDF(interviewId);
            const url = window.URL.createObjectURL(new Blob([data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = 'resume.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error("Error generating resume PDF:", error);
        } finally {
            setLoading(false);
        }
    }
    return {
        loading,
        report,
        reports,
        generateReport,
        getReportById,
        getReports,
        generateResumePDFReport
    };
}