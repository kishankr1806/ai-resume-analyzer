import axios from "axios";
import { API_URL } from "../../../api.js";
const api=axios.create({
    baseURL: API_URL,
    withCredentials:true,
})
/**
 * @description Generate an interview report based on the self-description, resume file, and job description provided by the user.
 */
export const generateInterviewReport=async(selfDescription,resumeFile,jobDescription)=>{
    const formData=new FormData();
    formData.append("selfDescription",selfDescription);
    formData.append("resume",resumeFile);
    formData.append("jobDescription",jobDescription);

    const response=await api.post("/api/interview/",formData,{
        headers:{
            "Content-Type":"multipart/form-data"
        }
    })
    return response.data;
}
/**
 * @description Retrieve an interview report by its ID.
 */
export const getInterviewReportById=async(interviewId)=>{
    const response=await api.get(`/api/interview/report/${interviewId}`);
    return response.data;
}
/**
 * @description Retrieve all interview reports for the user.
 */
export const getAllInterviewReports=async()=>{
    const response=await api.get("/api/interview/");
    return response.data;
}
/**
 * @description Generate a resume PDF based on the self-description, resume content, and job description associated with the provided interview ID.
 */
export const generateResumePDF = async (interviewId) => {
  const response = await api.post(
    `/api/interview/resume/pdf/${interviewId}`,
    null,
    {
      responseType: "blob",
    }
  );
  return response.data;
};