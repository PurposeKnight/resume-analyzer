const fs = require("fs");
const pdf = require("pdf-parse");
const extractSkills = require("../utils/skillExtractor");
const parseJobDescription = require("../utils/jobDescriptionParser");

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const jobDescription = req.body.jobDescription;
    if (!jobDescription) {
      return res.status(400).json({ error: "Job description required" });
    }

    const buffer = fs.readFileSync(req.file.path);
    const data = await pdf(buffer);
    const resumeText = data.text;

    const skillResult = extractSkills(resumeText, jobDescription);
    const jobInsights = parseJobDescription(jobDescription);

    // clean up the uploaded temp file
    fs.unlink(req.file.path, (err) => {
      if (err) console.error("Failed to delete temp file:", err);
    });

    res.json({
      message: "Resume analyzed successfully",
      ...skillResult,
      jobInsights,
    });
  } catch (err) {
    console.error(err);

    if (req.file && req.file.path) {
      fs.unlink(req.file.path, () => {});
    }

    res.status(500).json({ error: "Resume analysis failed" });
  }
};
