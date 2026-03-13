import { useState } from "react";
import "./ResumeAnalyzer.css";

function ResumeAnalyzer() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!resume) {
      setError("Please upload your resume first");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please enter a job description");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("jobDescription", jobDescription);

      const res = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.error || `Server error (${res.status})`);
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      if (err.message === "Failed to fetch") {
        setError("Can't reach the server. Make sure the backend is running on port 5000.");
      } else {
        setError(err.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 75) return "#10b981";
    if (score >= 50) return "#f59e0b";
    return "#ef4444";
  };

  const getScoreLabel = (score) => {
    if (score >= 75) return "Great Match!";
    if (score >= 50) return "Decent Match";
    if (score > 0) return "Needs Work";
    return "No Match";
  };

  const insights = result?.jobInsights;

  return (
    <div className="ra-wrapper">
      <div className="ra-container">
        <div className="ra-header">
          <div className="ra-icon">📄</div>
          <h1>Resume Analyzer</h1>
          <p className="ra-subtitle">
            Upload your resume and paste the job description to see how well you match
          </p>
        </div>

        <div className="ra-form">
          <div className="ra-upload-section">
            <label className="ra-upload-label">Resume (PDF)</label>
            <div className="ra-upload-area">
              <label className="ra-upload-btn" htmlFor="resume-input">
                <span className="ra-upload-icon">⬆</span>
                {resume ? "Change File" : "Choose File"}
              </label>
              <input
                id="resume-input"
                type="file"
                accept=".pdf"
                onChange={(e) => {
                  setResume(e.target.files[0]);
                  setError("");
                }}
              />
              <span className="ra-file-name">
                {resume ? resume.name : "No file selected"}
              </span>
            </div>
          </div>

          <div className="ra-textarea-section">
            <label className="ra-textarea-label">Job Description</label>
            <textarea
              rows="6"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                setError("");
              }}
            />
          </div>

          {error && (
            <div className="ra-error">
              <span>⚠</span> {error}
            </div>
          )}

          <button
            className="ra-analyze-btn"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? (
              <span className="ra-btn-loading">
                <span className="ra-spinner"></span>
                Analyzing...
              </span>
            ) : (
              "Analyze Resume"
            )}
          </button>
        </div>

        {result && (
          <div className="ra-results">
            {/* Score Section */}
            <div className="ra-score-card">
              <div
                className="ra-score-circle"
                style={{
                  borderColor: getScoreColor(result.matchScore),
                  color: getScoreColor(result.matchScore),
                }}
              >
                <span className="ra-score-number">{result.matchScore}%</span>
              </div>
              <p
                className="ra-score-label"
                style={{ color: getScoreColor(result.matchScore) }}
              >
                {getScoreLabel(result.matchScore)}
              </p>
            </div>

            <div className="ra-progress-bar">
              <div
                className="ra-progress-fill"
                style={{
                  width: `${result.matchScore}%`,
                  background: getScoreColor(result.matchScore),
                }}
              />
            </div>

            {/* Skills */}
            {result.matchedSkills.length > 0 && (
              <div className="ra-skills-section">
                <h3>
                  <span className="ra-check">✓</span> Matched Skills ({result.matchedSkills.length})
                </h3>
                <div className="ra-skills-list">
                  {result.matchedSkills.map((s, i) => (
                    <span key={i} className="ra-skill ra-matched">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {result.missingSkills.length > 0 && (
              <div className="ra-skills-section">
                <h3>
                  <span className="ra-cross">✗</span> Missing Skills ({result.missingSkills.length})
                </h3>
                <div className="ra-skills-list">
                  {result.missingSkills.map((s, i) => (
                    <span key={i} className="ra-skill ra-missing">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {result.matchedSkills.length === 0 && result.missingSkills.length === 0 && (
              <p className="ra-no-skills">
                No matching skills detected. Try a different job description or check your resume content.
              </p>
            )}

            {/* Job Description Insights */}
            {insights && (
              <div className="ra-insights">
                <h2 className="ra-insights-title">
                  <span>🔍</span> Job Description Insights
                </h2>

                <div className="ra-insights-grid">
                  <div className="ra-insight-card">
                    <div className="ra-insight-icon">📊</div>
                    <div className="ra-insight-label">Experience Level</div>
                    <div className="ra-insight-value">{insights.experienceLevel}</div>
                    {insights.yearsRequired && (
                      <div className="ra-insight-sub">{insights.yearsRequired}</div>
                    )}
                  </div>

                  <div className="ra-insight-card">
                    <div className="ra-insight-icon">💼</div>
                    <div className="ra-insight-label">Job Type</div>
                    <div className="ra-insight-value">
                      {insights.jobTypes.join(", ")}
                    </div>
                  </div>

                  <div className="ra-insight-card">
                    <div className="ra-insight-icon">🎓</div>
                    <div className="ra-insight-label">Education</div>
                    <div className="ra-insight-value">
                      {insights.education.join(", ")}
                    </div>
                  </div>

                  <div className="ra-insight-card">
                    <div className="ra-insight-icon">🏷️</div>
                    <div className="ra-insight-label">Domain</div>
                    <div className="ra-insight-value">
                      {insights.domains.join(", ")}
                    </div>
                  </div>

                  {insights.salary && (
                    <div className="ra-insight-card">
                      <div className="ra-insight-icon">💰</div>
                      <div className="ra-insight-label">Salary Range</div>
                      <div className="ra-insight-value">{insights.salary}</div>
                    </div>
                  )}

                  <div className="ra-insight-card">
                    <div className="ra-insight-icon">📝</div>
                    <div className="ra-insight-label">JD Complexity</div>
                    <div className="ra-insight-value">{insights.complexity}</div>
                    <div className="ra-insight-sub">{insights.wordCount} words</div>
                  </div>
                </div>

                {insights.responsibilities.length > 0 && (
                  <div className="ra-responsibilities">
                    <h3>📋 Key Responsibilities</h3>
                    <ul>
                      {insights.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {insights.benefits && insights.benefits.length > 0 && (
                  <div className="ra-benefits">
                    <h3>🎁 Mentioned Benefits</h3>
                    <div className="ra-skills-list">
                      {insights.benefits.map((b, i) => (
                        <span key={i} className="ra-skill ra-benefit">{b}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeAnalyzer;
