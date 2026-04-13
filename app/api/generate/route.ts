import { OpenAI } from "openai";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";

export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY is not set in environment variables.");
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const data = await request.json();
    const { role, jobUrl, linkedin, resumeText, skills } = data;

    // Generate resume using OpenAI
    const resumePrompt = `You are an expert resume writer. Create a professional resume summary tailored for the role of "${role}". 
The candidate has the following background: ${resumeText || "Not provided"}
Key skills: ${skills || "Not provided"}
LinkedIn: ${linkedin || "Not provided"}

Generate a concise, ATS-optimized resume summary that highlights relevant experience and skills for this specific role. Format it professionally with clear sections.`;

    const resumeResponse = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: resumePrompt }],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const resume =
      resumeResponse.choices[0]?.message?.content ||
      "Failed to generate resume";

    // Generate cover letter using OpenAI
    const coverLetterPrompt = `You are an expert cover letter writer. Create a compelling, personalized cover letter for the role of "${role}".
Job posting URL: ${jobUrl || "Not provided"}
Candidate background: ${resumeText || "Not provided"}
Key achievements and skills: ${skills || "Not provided"}

Write a professional cover letter that demonstrates why this candidate is the perfect fit for this specific role. Make it persuasive and tailor it to pass AI screening systems. Keep it to 3-4 paragraphs.`;

    const coverLetterResponse = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: coverLetterPrompt }],
      temperature: 0.7,
      max_tokens: 800,
    });

    const coverLetter =
      coverLetterResponse.choices[0]?.message?.content ||
      "Failed to generate cover letter";

    // Create Word document
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              text: "PROFESSIONAL RESUME",
              heading: HeadingLevel.HEADING_1,
              spacing: { after: 200 },
            }),
            new Paragraph({
              text: "Target Role: " + role,
              spacing: { after: 400 },
            }),
            ...resume.split("\n").map(
              (line) =>
                new Paragraph({
                  text: line || "",
                  spacing: { after: 100 },
                })
            ),
            new Paragraph({
              text: "",
              spacing: { after: 400 },
            }),
            new Paragraph({
              text: "COVER LETTER",
              heading: HeadingLevel.HEADING_1,
              spacing: { after: 200 },
            }),
            ...coverLetter.split("\n").map(
              (line) =>
                new Paragraph({
                  text: line || "",
                  spacing: { after: 100 },
                })
            ),
          ],
        },
      ],
    });

    // Generate Word document buffer
    const buffer = await Packer.toBuffer(doc);
    const uint8Array = new Uint8Array(buffer);

    // Return as downloadable file
    return new Response(uint8Array, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="resume-cover-letter-${role.replace(/\s+/g, "-").toLowerCase()}.docx"`,
      },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : "An error occurred while generating content",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

