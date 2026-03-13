# 📄 Resume Analyzer

Upload your resume and paste a job description to instantly see how well you match — with skill gap analysis and detailed job insights.

![Resume Analyzer](https://img.shields.io/badge/React-19-blue) ![Node](https://img.shields.io/badge/Node.js-Express-green) ![Status](https://img.shields.io/badge/Status-Active-brightgreen)

## Features

- **Skill Matching** — Compares your resume against the job description and shows matched vs missing skills
- **Match Score** — Visual percentage score with color-coded feedback (green/yellow/red)
- **Job Description Insights** — Automatically extracts:
  - Experience level & years required
  - Job type (Remote, Full-Time, Contract, etc.)
  - Education requirements
  - Domain/role category
  - Salary range (if mentioned)
  - Key responsibilities
  - Benefits & perks
- **PDF Parsing** — Extracts text from uploaded PDF resumes
- **Error Handling** — Friendly error messages for missing files, server issues, etc.

## Tech Stack

| Layer    | Tech                        |
|----------|-----------------------------|
| Frontend | React 19, CSS (Glassmorphism dark theme) |
| Backend  | Node.js, Express 5          |
| PDF      | pdf-parse                   |
| Upload   | Multer                      |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/PurposeKnight/resume-analyzer.git
cd resume-analyzer

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running Locally

```bash
# Terminal 1 — Start backend (port 5000)
cd backend
npm run dev

# Terminal 2 — Start frontend (port 3000)
cd frontend
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Usage

1. Click **Choose File** and upload your resume (PDF)
2. Paste the job description in the text area
3. Click **Analyze Resume**
4. View your match score, skill gaps, and job insights

## Project Structure

```
resume-analyzer/
├── backend/
│   ├── controllers/
│   │   └── analyzeController.js
│   ├── routes/
│   │   └── analyze.js
│   ├── utils/
│   │   ├── skillExtractor.js
│   │   └── jobDescriptionParser.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeAnalyzer.jsx
│   │   │   └── ResumeAnalyzer.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── .gitignore
└── README.md
```

## License

MIT