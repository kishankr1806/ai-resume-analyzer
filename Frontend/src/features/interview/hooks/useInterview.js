import {generateInterviewReport,getInterviewReportById,getAllInterviewReports } from "../services/Interview.api.js";
import {useContext,useState,useEffect} from "react";
import { InterviewContext } from "../Interview.context.jsx";

export const useInterview = () => {
    const context = useContext(InterviewContext);
    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }
    const {loading,setLoading,report,setReport,reports,setReports} = context;
    const generateReport = async (selfDescription,resumeFile,jobDescription) => {
        setLoading(true);
        try {
            const data = await generateInterviewReport(selfDescription,resumeFile,jobDescription);
            setReport(data.interviewReport);
        } catch (error) {
            console.error("Error generating interview report:", error);
        
        } finally {
            setLoading(false);
        }
    }
    const getReportById = async (interviewId) => {
        setLoading(true);
        try {
            const data = await getInterviewReportById(interviewId);
            setReport(data.interviewReport);
        } catch (error) {
            console.error("Error fetching interview report:", error);
        } finally {
            setLoading(false);
        }
    }
    const getReports = async () => {
        setLoading(true);
        try {
            const data = await getAllInterviewReports();
            setReports(data.interviewReports);
        } catch (error) {
            console.error("Error fetching interview reports:", error);
        } finally {
            setLoading(false);
        }
    }   
}