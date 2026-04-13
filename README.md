# AI Resume + Cover Letter Generator

A Next.js app for generating tailored resume and cover letter content based on a job posting URL, LinkedIn profile, and your existing resume input.

## What this app can do

- Accept a job posting URL to tailor wording to the role
- Accept a target role or title
- Accept your LinkedIn profile URL
- Accept pasted resume text, skills, and highlights
- Accept an optional resume file upload
- Generate a draft resume summary and cover letter

## How to run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Next steps

1. Replace the placeholder `/api/generate` route with a real AI backend.
2. Add OpenAI, Anthropic, or another LLM provider.
3. Add resume parsing and LinkedIn scraping/validation.
4. Improve formatting and export to PDF or plain text.

## Notes

The current starter includes a demo API endpoint in `app/api/generate/route.ts`. It returns placeholder content so the UI works immediately. Replace that logic with a real AI call and secure your API key in environment variables.
