export async function POST(request: Request) {
  const data = await request.json();
  const { role, jobUrl, linkedin, resumeText, skills, resumeFileName } = data;

  // TODO: Replace this with an actual AI / LLM call.
  // For example, call OpenAI from the server with process.env.OPENAI_API_KEY.

  const coverLetter = `Dear hiring team,\n\nI am excited to apply for the position of ${role || "[target role]"}. Based on the job posting URL ${jobUrl || "[none provided]"}, my experience and skills are a strong match. I have worked on similar projects and bring the qualifications needed to succeed in this role.\n\nThank you for your time and consideration.\n\nSincerely,\n[Your Name]`;

  const resume = `AI-generated resume summary tailored to ${role || "your role"}.\n\nLinkedIn: ${linkedin || "not provided"}\n\nSkills / Highlights:\n${skills || "Add key technical and domain skills here."}\n\nResume file: ${resumeFileName || "no file uploaded"}`;

  return new Response(JSON.stringify({ resume, coverLetter }), {
    headers: { "Content-Type": "application/json" },
  });
}
