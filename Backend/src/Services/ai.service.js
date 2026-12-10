
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .min(0)
    .max(100)
    .describe("Match score between the candidate's resume and job description"),

  technicalQuestions: z
    .array(
      z.object({
        question: z.string().describe("Technical interview question"),
        intention: z.string().describe("Purpose of the question"),
        answer: z.string().describe("Detailed sample answer"),
      })
    )
    .length(5)
    .describe("Five technical interview questions"),

  behaviouralQuestions: z
    .array(
      z.object({
        question: z.string().describe("Behavioural interview question"),
        intention: z.string().describe("Purpose of the question"),
        answer: z.string().describe("Detailed sample answer"),
      })
    )
    .length(5)
    .describe("Five behavioural interview questions"),

  skillGaps: z
    .array(
      z.object({
        skill: z.string().describe("Skill requiring improvement"),
        severity: z
          .enum(["low", "medium", "high"])
          .describe("Severity of the skill gap"),
      })
    )
    .min(3)
    .max(6)
    .describe("Skill gaps relevant to the job"),

  preparationPlan: z
    .array(
      z.object({
        day: z.number().int().min(1).max(7),
        focus: z.string().describe("Focus for the day"),
        tasks: z.array(z.string()).describe("Preparation tasks"),
      })
    )
    .length(7)
    .describe("Seven-day preparation plan"),
  title: z.string().describe("Title of the interview report"),
});

// Convert the Zod schema to JSON Schema for Gemini
const interviewJsonSchema = z.toJSONSchema(interviewReportSchema);

const generateInterviewReport = async ({
  resume,
  selfDescription,
  jobDescription,
}) => {
    console.log("Generating interview report with the following inputs:");
  const prompt = `
You are an expert technical interviewer, resume evaluator,
and career preparation coach.

Analyze the candidate's resume and self-description against
the supplied job description.

JOB DESCRIPTION:
${jobDescription}

CANDIDATE RESUME:
${resume}

CANDIDATE SELF-DESCRIPTION:
${selfDescription}

Requirements:

1. Generate a realistic matchScore between 0 and 100.
2. Generate exactly 5 technical interview questions.
3. Generate exactly 5 behavioural interview questions.
4. Include question, intention, and a detailed sample answer
   for every question.
5. Identify 3 to 6 relevant skill gaps.
6. Use only low, medium, or high for severity.
7. Generate exactly 7 preparation-plan entries numbered 1 to 7.
8. Include actionable tasks for each day.
9. Prioritize important job requirements and skill gaps.
10. Do not invent qualifications, achievements, or experience.
11. Return data matching the supplied JSON schema.
12. Return no Markdown or additional commentary.
`;

  const res = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: prompt,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: interviewJsonSchema,
    },
  });

  if (!res.output_text) {
    throw new Error("Gemini returned an empty response");
  }

  let parsedResponse;

  try {
    parsedResponse = JSON.parse(res.output_text);
  } catch {
    throw new Error("Gemini returned invalid JSON");
  }

  const validatedResponse =
    interviewReportSchema.safeParse(parsedResponse);

  if (!validatedResponse.success) {
    console.error(validatedResponse.error.issues);
    throw new Error("Generated interview report failed validation");
  }
  
  return validatedResponse.data;
};

export default generateInterviewReport;
