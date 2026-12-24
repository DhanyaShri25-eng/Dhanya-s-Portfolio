/**
 * Generates and downloads a print-ready HTML resume matching DHANYA SHRI.A.C's
 * verified resume PDF.
 */
export function downloadResumeFile() {
  const resumeHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>DHANYA SHRI.A.C - Resume</title>
  <style>
    body {
      font-family: 'Georgia', 'Times New Roman', serif;
      color: #111827;
      max-width: 820px;
      margin: 34px auto;
      padding: 0 28px;
      line-height: 1.48;
      font-size: 14px;
    }
    .header {
      text-align: center;
      margin-bottom: 18px;
    }
    .header h1 {
      margin: 0 0 4px;
      font-size: 20px;
      letter-spacing: 0.04em;
      color: #0f172a;
    }
    .header .contact-line {
      font-size: 13.5px;
      color: #1e293b;
    }
    .header .link-line {
      font-style: italic;
      font-size: 13.5px;
      color: #1e293b;
    }
    h2 {
      font-size: 13.5px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      border-bottom: 1.5px solid #1e3a5f;
      padding-bottom: 2px;
      margin: 16px 0 8px;
    }
    p {
      margin: 0 0 8px;
    }
    .skill-row {
      margin-bottom: 4px;
    }
    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-weight: 700;
      margin-top: 6px;
    }
    .exp-sub {
      font-style: italic;
      margin-bottom: 4px;
    }
    ul {
      margin: 4px 0 10px;
      padding-left: 20px;
    }
    li {
      margin-bottom: 3px;
    }
    .edu-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-top: 6px;
    }
    .edu-title {
      font-weight: 700;
    }
    .edu-sub {
      font-style: italic;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>DHANYA SHRI.A.C</h1>
    <div class="contact-line">Erode, Tamil Nadu 625531 | +91 7010615946 | acdhanyashri@gmail.com</div>
    <div class="link-line">https://www.linkedin.com/in/dhanya-shri-b7142432b</div>
  </div>

  <h2>Professional Summary</h2>
  <p>
    I am a Third-year Artificial Intelligence &amp; Data Science undergraduate with hands-on project experience
    building AI-driven and product-focused solutions. Skilled in Python, machine learning, and deep learning,
    with a track record of taking concepts from research through to working prototypes. Seeking a role to apply
    technical and problem-solving skills in a professional environment while working toward a long-term goal
    of building impactful technology ventures.
  </p>

  <h2>Skills</h2>
  <div class="skill-row"><strong>Programming Languages:</strong> Python, Java</div>
  <div class="skill-row"><strong>AI / Machine Learning:</strong> Machine Learning, Deep Learning</div>
  <div class="skill-row"><strong>Tools &amp; Platforms:</strong> Antigravity, Prompting</div>
  <div class="skill-row"><strong>Languages:</strong> English (Fluent), Tamil (Fluent)</div>

  <h2>Project Experience</h2>
  <div class="exp-header">
    <span>NexRide — Multi-Service Travel Tracking App</span>
    <span>2026 – Present</span>
  </div>
  <div class="exp-sub">Developer | Erode, Tamil Nadu</div>
  <ul>
    <li>Conceived and led a multi-service travel app concept from idea to prototype, defining the core value proposition.</li>
    <li>Conducted user research to identify key user needs and translate them into prioritized product features.</li>
    <li>Developed the marketing strategy, brand identity, and pitch presentation for the product.</li>
    <li>Coordinated the UI/UX structure and product roadmap, ensuring consistent brand and product messaging.</li>
  </ul>

  <div class="exp-header">
    <span>Transit-IQ</span>
    <span></span>
  </div>
  <ul>
    <li>Developed TransitIQ, an AI-powered Smart College Transport Management System.</li>
    <li>Designed an RFID-based student authentication and automated attendance system.</li>
    <li>Built a real-time dashboard for transport, bus pass, and fee management.</li>
    <li>Integrated ESP32, RFID, and Cloud Database for seamless data processing.</li>
    <li>Implemented parent notifications, bus pass renewal, and transport analytics to improve operational efficiency.</li>
  </ul>

  <h2>Education</h2>
  <div class="edu-row">
    <span class="edu-title">Nandha Engineering College</span>
    <span>Expected 2028</span>
  </div>
  <div class="edu-sub">B.Tech, Artificial Intelligence &amp; Data Science | Erode, Tamil Nadu</div>
  <div>CGPA: 7.9 / 10 (in progress)</div>

  <div class="edu-row">
    <span class="edu-title">Mother's Matriculation Higher Secondary School</span>
    <span>2024</span>
  </div>
  <div class="edu-sub">Higher Secondary (12th) | Erode, Tamil Nadu</div>
  <div>Percentage: 82.17%</div>

  <div class="edu-row">
    <span class="edu-title">Mother's Matriculation Higher Secondary School</span>
    <span>2022</span>
  </div>
  <div class="edu-sub">SSLC (10th) | Erode, Tamil Nadu</div>
  <div>Percentage: 78.2%</div>

  <h2>Internship, Honors &amp; Certifications</h2>
  <div class="exp-header">
    <span>LITZ Tech — Internship (Deep Learning &amp; Machine Learning)</span>
    <span>Hopes, Coimbatore</span>
  </div>
  <ul>
    <li>Learned and worked on Deep Learning (DL) and Machine Learning (ML) concepts.</li>
  </ul>

  <div class="exp-header">
    <span>1st Prize — Paper Presentation (NexRide | nexride.co.in)</span>
    <span>TRENTECH 2026</span>
  </div>
  <div>M.P. Nachimuthu M. Jaganathan Engineering College (National Level Technical Symposium, Cash Award)</div>

  <div class="exp-header">
    <span>Project Expo 2026 — Applications of AI in the Digital Era</span>
    <span>21 Aug 2026</span>
  </div>
  <div>The Institution of Engineers (India), Coimbatore &amp; Sri Shakthi Institute of Engineering and Technology</div>

  <div class="exp-header">
    <span>NPTEL Elite Certification — Forests and their Management (73%)</span>
    <span>Jan–Apr 2026</span>
  </div>
  <div>IIT Kanpur (SWAYAM) • Roll No: NPTEL26BT23S654500685</div>

  <div class="exp-header">
    <span>Learn Power BI Data Modeling with DAX — Simplilearn SkillUP</span>
    <span>12 Oct 2026</span>
  </div>
  <div>Credential ID: 10879893</div>

  <div class="exp-header">
    <span>Power BI Data Modelling Basics — Microsoft / Simplilearn SkillUP</span>
    <span>30 Sep 2026</span>
  </div>
  <div>Credential ID: 10815819</div>

  <div class="exp-header">
    <span>Agentic AI Webinar — Brand Monk Academy (NSDC)</span>
    <span>4 Jul 2026</span>
  </div>
  <div>Credential ID: SMAPARMQ07624438</div>
</body>
</html>`;

  const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'DHANYA_SHRI_AC_Resume.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
