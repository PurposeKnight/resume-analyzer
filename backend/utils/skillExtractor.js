const SKILLS = [
  "javascript", "typescript", "react", "angular", "vue",
  "node", "express", "next.js", "nest.js",
  "mongodb", "sql", "postgresql", "mysql", "redis",
  "html", "css", "sass", "tailwind",
  "python", "django", "flask", "fastapi",
  "java", "spring", "kotlin",
  "c", "c++", "c#", "rust", "go",
  "git", "docker", "kubernetes",
  "aws", "azure", "gcp",
  "graphql", "rest", "api",
  "figma", "linux", "ci/cd", "terraform",
  "machine learning", "data science", "tensorflow", "pytorch",
];

function extractSkills(resumeText, jobText) {
  const resume = resumeText.toLowerCase();
  const job = jobText.toLowerCase();

  const requiredSkills = SKILLS.filter((skill) => job.includes(skill));
  const matchedSkills = requiredSkills.filter((skill) => resume.includes(skill));
  const missingSkills = requiredSkills.filter((skill) => !resume.includes(skill));

  const matchScore =
    requiredSkills.length === 0
      ? 0
      : Math.round((matchedSkills.length / requiredSkills.length) * 100);

  return {
    matchScore,
    matchedSkills,
    missingSkills,
    totalRequired: requiredSkills.length,
  };
}

module.exports = extractSkills;
