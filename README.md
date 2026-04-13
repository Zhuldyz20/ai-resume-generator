# AI Resume + Cover Letter Generator

A Next.js app for generating AI-powered, tailored resume and cover letter content based on a job posting URL, LinkedIn profile, and your existing resume input. Outputs are generated as Word documents (.docx).

## What this app does

- Accept a job posting URL to tailor wording to the role
- Accept a target role or job title
- Accept your LinkedIn profile URL
- Accept pasted resume text, skills, and highlights
- Accept an optional resume file upload
- Generate a professional resume summary using OpenAI
- Generate a compelling cover letter using OpenAI
- Download output as a formatted Word document

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Get an OpenAI API key

1. Go to https://platform.openai.com/account/api-keys
2. Click "Create new secret key"
3. Copy the key (you won't see it again)

### 3. Set the environment variable

Create a `.env.local` file in the project root:

```
OPENAI_API_KEY=sk_test_YOUR_KEY_HERE
```

Replace `YOUR_KEY_HERE` with your actual OpenAI API key.

### 4. Run locally

```bash
npm run dev
```

Then open `http://localhost:3000`.

## How it works

1. Fill in the form with job details, your background, and skills
2. Click "Generate resume & cover letter"
3. The app sends your info to OpenAI's GPT-4o-mini model
4. AI generates:
   - A professional, ATS-optimized resume tailored to the role
   - A compelling cover letter highlighting your fit
5. Both are formatted into a Word document and automatically downloaded

## Features

- **ATS-Optimized**: Resume and cover letters are tailored to pass AI screening systems
- **Personalized**: Content is customized based on the specific job role and requirements
- **Word Format**: Professional output in .docx format for easy editing
- **Fast**: Uses efficient GPT-4o-mini model for quick generation

## Cost

OpenAI charges per API call. For reference:
- GPT-4o-mini is one of the cheapest models
- Each generation call costs a few cents

Monitor your usage at https://platform.openai.com/account/billing/tokens

## Notes

- Keep your `OPENAI_API_KEY` secret and never commit it to git
- The `.env.local` file is already in `.gitignore`
- For production deployment, set environment variables in your hosting platform (Vercel, etc.)
