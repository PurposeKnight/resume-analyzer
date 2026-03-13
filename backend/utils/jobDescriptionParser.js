const EXPERIENCE_PATTERNS = [
  { regex: /\b(\d+)\s*\+?\s*years?\b/gi, type: "years" },
  { regex: /\bsenior\b/i, level: "Senior" },
  { regex: /\bjunior\b/i, level: "Junior" },
  { regex: /\bintern\b/i, level: "Intern" },
  { regex: /\bfresher\b/i, level: "Fresher" },
  { regex: /\blead\b/i, level: "Lead" },
  { regex: /\bprincipal\b/i, level: "Principal" },
  { regex: /\bstaff\b/i, level: "Staff" },
  { regex: /\bmid[\s-]?level\b/i, level: "Mid-Level" },
  { regex: /\bentry[\s-]?level\b/i, level: "Entry Level" },
  { regex: /\bmanager\b/i, level: "Manager" },
  { regex: /\bdirector\b/i, level: "Director" },
];

const JOB_TYPES = [
  { regex: /\bfull[\s-]?time\b/i, label: "Full-Time" },
  { regex: /\bpart[\s-]?time\b/i, label: "Part-Time" },
  { regex: /\bremote\b/i, label: "Remote" },
  { regex: /\bhybrid\b/i, label: "Hybrid" },
  { regex: /\bon[\s-]?site\b/i, label: "On-Site" },
  { regex: /\bcontract\b/i, label: "Contract" },
  { regex: /\bfreelance\b/i, label: "Freelance" },
  { regex: /\binternship\b/i, label: "Internship" },
  { regex: /\btemporary\b/i, label: "Temporary" },
];

const EDUCATION_KEYWORDS = [
  { regex: /\bph\.?d\.?\b/i, label: "PhD" },
  { regex: /\bmaster'?s?\b|\bm\.?s\.?\b|\bm\.?tech\b|\bmba\b/i, label: "Master's Degree" },
  { regex: /\bbachelor'?s?\b|\bb\.?s\.?\b|\bb\.?tech\b|\bb\.?e\.?\b/i, label: "Bachelor's Degree" },
  { regex: /\bdiploma\b/i, label: "Diploma" },
  { regex: /\bcertification\b|\bcertified\b/i, label: "Certification Required" },
  { regex: /\bcomputer science\b/i, label: "Computer Science" },
  { regex: /\bengineering\b/i, label: "Engineering" },
];

const ROLE_CATEGORIES = [
  { regex: /\bfrontend\b|\bfront[\s-]?end\b|\bui\b|\bux\b/i, label: "Frontend" },
  { regex: /\bbackend\b|\bback[\s-]?end\b|\bserver[\s-]?side\b/i, label: "Backend" },
  { regex: /\bfull[\s-]?stack\b/i, label: "Full Stack" },
  { regex: /\bdevops\b|\bsre\b|\binfrastructure\b/i, label: "DevOps / Infrastructure" },
  { regex: /\bdata\s*(science|scientist|analyst|engineer)\b/i, label: "Data" },
  { regex: /\bmachine learning\b|\bml\b|\bai\b|\bdeep learning\b/i, label: "AI / Machine Learning" },
  { regex: /\bmobile\b|\bandroid\b|\bios\b|\bflutter\b|\breact native\b/i, label: "Mobile Development" },
  { regex: /\bqa\b|\btesting\b|\bquality assurance\b|\bsdet\b/i, label: "Quality Assurance" },
  { regex: /\bsecurity\b|\bcybersecurity\b|\binfosec\b/i, label: "Security" },
  { regex: /\bcloud\b|\baws\b|\bazure\b|\bgcp\b/i, label: "Cloud" },
  { regex: /\bproduct\s*manager\b|\bproduct\s*owner\b/i, label: "Product Management" },
  { regex: /\bdesign\b|\bfigma\b|\bsketch\b|\badobe\b/i, label: "Design" },
];

const BENEFIT_KEYWORDS = [
  /\bhealth\s*insurance\b/i,
  /\b401\s*k\b/i,
  /\bpto\b|\bpaid\s*time\s*off\b|\bvacation\b/i,
  /\bstock\b|\bequity\b|\brsu\b|\boptions\b/i,
  /\bbonus\b/i,
  /\bflexible\s*(hours?|schedule|working)\b/i,
  /\blearning\b|\btraining\b|\bdevelopment\b/i,
  /\bremote\s*(work|friendly)\b|\bwork\s*from\s*home\b/i,
];

const RESPONSIBILITY_INDICATORS = [
  /^[\s]*[-•*]\s+(.+)/,
  /^\d+[.)]\s+(.+)/,
];

function parseJobDescription(jobText) {
  const text = jobText || "";
  const lower = text.toLowerCase();
  const lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean);

  // experience level
  let experienceLevel = "Not specified";
  let yearsRequired = null;

  for (const pattern of EXPERIENCE_PATTERNS) {
    if (pattern.type === "years") {
      const match = pattern.regex.exec(text);
      if (match) {
        yearsRequired = parseInt(match[1]);
      }
    } else if (pattern.regex.test(text)) {
      experienceLevel = pattern.level;
    }
  }

  if (yearsRequired !== null && experienceLevel === "Not specified") {
    if (yearsRequired <= 1) experienceLevel = "Entry Level";
    else if (yearsRequired <= 3) experienceLevel = "Junior-Mid";
    else if (yearsRequired <= 6) experienceLevel = "Mid-Senior";
    else experienceLevel = "Senior+";
  }

  // job type
  const jobTypes = [];
  for (const jt of JOB_TYPES) {
    if (jt.regex.test(text)) jobTypes.push(jt.label);
  }

  // education
  const education = [];
  for (const ed of EDUCATION_KEYWORDS) {
    if (ed.regex.test(text)) education.push(ed.label);
  }

  // role categories
  const domains = [];
  for (const rc of ROLE_CATEGORIES) {
    if (rc.regex.test(text)) {
      if (!domains.includes(rc.label)) domains.push(rc.label);
    }
  }

  // benefits
  const benefits = [];
  for (const b of BENEFIT_KEYWORDS) {
    const match = text.match(b);
    if (match) {
      let label = match[0].trim();
      label = label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
      if (!benefits.includes(label)) benefits.push(label);
    }
  }

  // extract key responsibilities (bullet points)
  const responsibilities = [];
  let inResponsibilities = false;
  for (const line of lines) {
    if (/responsibilit|what you.?ll do|your role|key duties|job duties/i.test(line)) {
      inResponsibilities = true;
      continue;
    }
    if (inResponsibilities) {
      if (/requirement|qualification|what we.?re looking|nice to have|about us|benefits|perks/i.test(line)) {
        inResponsibilities = false;
        continue;
      }
      for (const pattern of RESPONSIBILITY_INDICATORS) {
        const match = line.match(pattern);
        if (match) {
          const cleaned = match[1].trim();
          if (cleaned.length > 15 && cleaned.length < 300) {
            responsibilities.push(cleaned);
          }
          break;
        }
      }
    }
  }

  // word count for a rough complexity gauge
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  let complexity = "Simple";
  if (wordCount > 400) complexity = "Very Detailed";
  else if (wordCount > 200) complexity = "Detailed";
  else if (wordCount > 80) complexity = "Moderate";

  // salary detection
  let salary = null;
  const salaryMatch = text.match(/\$[\d,]+\s*[-–]\s*\$[\d,]+/);
  if (salaryMatch) {
    salary = salaryMatch[0];
  } else {
    const salaryMatch2 = text.match(/\$[\d,]+\s*(?:k|per\s*year|annually|\/yr)/i);
    if (salaryMatch2) salary = salaryMatch2[0];
  }

  return {
    experienceLevel,
    yearsRequired: yearsRequired !== null ? `${yearsRequired}+ years` : null,
    jobTypes: jobTypes.length ? jobTypes : ["Not specified"],
    education: education.length ? education : ["Not specified"],
    domains: domains.length ? domains : ["General"],
    responsibilities: responsibilities.slice(0, 6),
    benefits: benefits.length ? benefits : null,
    salary,
    complexity,
    wordCount,
  };
}

module.exports = parseJobDescription;
