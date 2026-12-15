// Portfolio Data Configuration for Deepak Goud
// Edit this file to update portfolio content

export const personalInfo = {
  name: "Deepak Goud",
  headline: "Digital Forensics | Cybersecurity | Malware & Threat Analysis",
  location: "Pune, Maharashtra, India",
  email: "deepakgoud9844@gmail.com",
  github: "https://github.com/DeepakG-077",
  linkedin: "https://www.linkedin.com/in/deepak-goud-59894838b/",
};

export const hero = {
  mainHeadline: "Investigating Digital Evidence. Understanding Cyber Threats. Building Secure Systems.",
  subHeadline: "I'm Deepak Goud, a Cybersecurity & Digital Forensics postgraduate student focused on digital investigations, malware analysis, threat detection, and security engineering.",
};

export const about = {
  title: "About Me",
  content: `I am a M.Sc. Cyber Security & Forensics student with a deep interest in understanding how digital systems are compromised and how security tools can help detect, investigate, and prevent threats.

My background combines digital forensic investigation, security analysis, evidence management, malware and URL analysis, secure application development, and practical cybersecurity projects.

I am passionate about leveraging technical skills to solve complex security challenges and contribute to meaningful cybersecurity initiatives.`,
  interests: [
    "Digital Forensics",
    "Digital Forensics and Incident Response (DFIR)",
    "Cybercrime Investigation",
    "Malware Analysis",
    "Threat Analysis",
    "Application Security",
  ],
};

// DFIR Tab Visualizer content
export const dfirTabs = [
  {
    id: "investigate",
    label: "01 Investigate",
    caption: "Digital Evidence & Chain of Custody",
    image: "/investigate.png",
    telemetry: [
      "SHA256: a1b2c3d4e5f6... for disk_image.001",
      "Chain-of-custody log: 2026-07-15 09:42 UTC",
      "Write-blocker: SAT/DIE verified",
      "Mount point: /mnt/forensic/readonly",
    ],
    breakdown: [
      "Acquisition: Bitstream imaging with FTK Imager",
      "Integrity: SHA-256 + MD5 hash verification",
      "Documentation: Chain-of-custody form signed",
      "Storage: Evidence locker + encrypted archive",
    ],
  },
  {
    id: "analyze",
    label: "02 Analyze",
    caption: "Malware/URL Threat Triage",
    image: "/analyze.png",
    telemetry: [
      "VirusTotal: 0/68 detections for sample.bin",
      "URLScan.io: Domain reputation score 72/100",
      "ExifTool: GPS 22.3094° N, 73.1812° E",
      "Timeline: 2026-06-20 14:15 UTC first seen",
    ],
    breakdown: [
      "Static analysis: Strings + PE header inspection",
      "Dynamic analysis: Cuckoo Sandbox behavioral report",
      "URL triage: Phishing pattern matching",
      "Threat intel: IoC correlation with MISP feed",
    ],
  },
  {
    id: "defend",
    label: "03 Defend",
    caption: "Secure Backend Hardening",
    image: "/defend.png",
    telemetry: [
      "JWT: HS256, 15-min expiry, refresh rotation",
      "bcrypt: cost factor 12 for password hashing",
      "SQLite: WAL mode, parameterized queries",
      "Nmap: Top 1000 ports — 0 open critical",
    ],
    breakdown: [
      "Authentication: JWT + bcrypt layered defense",
      "Authorization: RBAC middleware enforcement",
      "Input validation: Parameterized SQL queries",
      "Monitoring: Real-time threat detection + logging",
    ],
  },
];

// Forensic artifact drawer content
export const forensicArtifacts = {
  1: {
    title: "Evidence Collection — Chain of Custody Log",
    lines: [
      "COC-FORM-2026-0715 · CASE #DF-2026-0447",
      "Item: Seagate ST1000DM010 (1TB SATA HDD)",
      "Serial: Z4Y3K7M2 · Acquired: 2026-07-15 09:42:18 UTC",
      "Write-blocker: Tableau T8 · Interface: USB 3.0",
      "Imaging tool: FTK Imager 5.1.1.13",
      "Image path: /mnt/evidence/DF-2026-0447/E01",
      "Hash verified: SHA-256 3f2a9c...e1b4d7 ✓",
    ],
  },
  2: {
    title: "Integrity Verification — Hash Verification Log",
    lines: [
      "$ md5sum /mnt/evidence/DF-2026-0447/E01",
      "d41d8cd98f00b204e9800998ecf8427e  E01",
      "",
      "$ sha256sum /mnt/evidence/DF-2026-0447/E01",
      "3f2a9c1e7b4d5f6a8c9b0e1d2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a  E01",
      "",
      "Verification: MATCH ✓ · Integrity preserved",
    ],
  },
  3: {
    title: "Metadata Extraction — ExifTool Output",
    lines: [
      "ExifTool Version: 12.76",
      "File Name: screenshot_2026-06-20.jpg",
      "File Size: 2.4 MB · MIME: image/jpeg",
      "",
      "GPS Position: 22°18'33.84\"N, 73°10'52.32\"E",
      "GPS Latitude: 22.3094° N",
      "GPS Longitude: 73.1812° E",
      "GPS Altitude: 58 m above sea level",
      "",
      "Create Date: 2026:06:20 14:15:22",
      "Modify Date: 2026:06:20 14:15:22",
      "Software: Adobe Lightroom Classic 13.2",
    ],
  },
  4: {
    title: "Timeline Analysis — Reconstructed Event Log",
    lines: [
      "TIMELINE-DF-2026-0447 · UTC+5:30",
      "",
      "2026-06-20 14:15:22 — File created: malware_sample.exe",
      "2026-06-20 14:16:01 — Network connection: 45.89.231.12:443",
      "2026-06-20 14:17:45 — Registry modification: RunOnce",
      "2026-06-20 14:19:12 — Scheduled task: SystemUpdate",
      "2026-06-20 14:21:33 — Data exfiltration: 14.2 MB outbound",
    ],
  },
  5: {
    title: "Documentation — Forensic Report Summary",
    lines: [
      "NIST SP 800-61 Rev. 2 · ISO/IEC 27037 Aligned",
      "Report ID: FR-DF-2026-0447-A",
      "Classification: CONFIDENTIAL — LAW ENFORCEMENT",
      "",
      "1. Identification: Digital evidence acquired (1 item)",
      "2. Preservation: Write-blocked imaging, SHA-256 verified",
      "3. Analysis: Malware triage + timeline reconstruction",
      "4. Reporting: Findings + IoC + remediation steps",
      "",
      "Prepared by: Deepak Goud — Digital Specialist",
      "Date: 2026-07-15 · Location: Pune, Maharashtra, IN",
    ],
  },
};

// Architecture flow tags per project
export const projectArchitectures: Record<string, string> = {
    projectType: "ANDROID CYBERSECURITY & CRYPTOGRAPHY UTILITY",
    title: "Secure Pass Analyzer",
    image: "/secure-pass-analyzer-preview.png",
    type: "Native Android Password Entropy & Security Audit App",
    technology: ["Android (Java/Kotlin)", "Shannon Entropy", "Cryptographic Checks", "Material Dark UI"],
    description: "Native Android cybersecurity utility that evaluates password resilience in real time using mathematical entropy modeling, brute-force crack-time estimation, and rule-based vulnerability diagnostics—processed locally on-device.",
    highlights: [
      "Real-time Shannon entropy bit calculation paired with a dynamic visual strength gauge",
      "Estimated brute-force and dictionary attack crack-time modeling across hardware tiers",
      "Automated policy diagnostics checking length, character diversity, and predictable patterns",
      "Zero-network, zero-storage local execution ensuring entered credentials never leave the device",
    ],
    liveLink: "",
    githubLink: "https://github.com/DeepakG-077/Secure-Pass-Analyzer",
  };

// Additional projects for Section 03 (Featured projects become 4 core cyber projects)
export const featuredProjects = [
  {
    title: "EvidenceChain",
    image: "/evidencechain-preview.png",
    type: "Digital Evidence Management System",
    projectType: "M.Sc. Minor Project",
    team: "3 members",
    technology: ["Flask", "MongoDB", "Render"],
    duration: "July–August 2026",
    description: "A digital evidence management and investigation-record tracking platform designed for forensic investigators.",
    highlights: [
      "Digital evidence management",
      "Investigation record tracking",
      "Evidence documentation",
      "Flask backend",
      "MongoDB database",
      "Live deployment",
      "33-page technical report",
      "UML diagrams, data dictionaries, and test cases",
    ],
    liveLink: "https://evidencechain.onrender.com/dashboard",
    githubLink: "https://github.com/Rupesh-001/Digital-Evidence-Management-System",
    hasReport: true,
    reportPages: 33,
  },
  {
    title: "ViroScan",
    image: "/viroscan-preview.png",
    type: "Web-Based Malware & Threat Detection Platform",
    projectType: "BCA Final-Year Project",
    technology: ["Python", "Flask", "SQLite", "VirusTotal API"],
    year: "2025",
    description: "A security platform that analyzes submitted URLs and uploaded files using threat intelligence.",
    highlights: [
      "URL scanner",
      "File scanner",
      "VirusTotal API integration",
      "Scan history dashboard",
      "Threat reporting",
      "Admin panel",
      "Chrome browser extension for malware detection",
    ],
    liveLink: "https://viroscan-demo.onrender.com",
    githubLink: "https://github.com/DeepakG-077/viroscan-project",
  },
  {
    title: "Secure Pass Analyzer",
    image: "/secure-pass-analyzer-preview.png",
    type: "Android Password Entropy & Security Audit App",
    technology: ["Android (Java/Kotlin)", "Shannon Entropy", "Cryptographic Checks", "Material Dark UI"],
    description: "Native Android cybersecurity utility that evaluates password resilience in real time using mathematical entropy modeling, brute-force crack-time estimation, and rule-based vulnerability diagnostics—processed 100% locally on-device.",
    highlights: [
      "Real-time Shannon entropy bit calculation paired with a dynamic visual strength gauge",
      "Estimated brute-force and dictionary attack crack-time modeling across hardware tiers",
      "Automated policy diagnostics checking length, character-set diversity, and predictable patterns",
      "Zero-network, zero-storage architecture ensuring entered credentials never leave the device",
    ],
    liveLink: "",
    githubLink: "https://github.com/DeepakG-077/Secure-Pass-Analyzer",
  },
  {
    title: "Traveloop",
    image: "/traveloop-preview.png",
    type: "Full-Stack Travel Planning Application",
    technology: ["Next.js", "TypeScript", "Flask", "JWT authentication", "bcrypt", "SQLite"],
    description: "A secure travel planning application focusing on secure authentication and backend security.",
    highlights: [
      "Secure authentication",
      "Password protection with bcrypt",
      "Backend integration",
      "Application security considerations",
    ],
    liveLink: "https://traveloop-app.vercel.app",
    githubLink: "",
  },
];

export const otherProjects = [
  {
    title: "Pradeep Enterprises Billing App",
    type: "Additional Software Engineering Project",
    technology: ["React", "Vite", "jsPDF"],
    description: "GST invoice generation application with PDF export functionality.",
    highlights: [
      "GST invoice generation",
      "A4 PDF generation",
      "CGST and SGST calculations",
      "Automatic item pagination",
      "Unicode font support for the Indian Rupee symbol",
    ],
    githubLink: "https://github.com/DeepakG-077/Buisness-GST-Bill-Generator",
  },
];

export const research = {
  title: "Research & Technical Writing",
  topic: "AI-driven Fake News and Social Engineering Detection",
  description: "Research documentation exploring AI-driven detection concepts for fake news and social engineering attacks.",
  highlights: [
    "Research documentation",
    "AI-driven detection concepts",
    "Social engineering analysis",
    "IETE Journal of Research formatting",
    "IEEE-style references",
  ],
  note: "Research in progress — not yet published",
};

export const forensicWorkflow = {
  title: "Investigation Workflow",
  description: "Overview of the digital forensics investigation process based on practical training.",
  steps: [
    {
      step: 1,
      title: "Evidence Collection",
      description: "Proper handling and documentation of digital evidence to maintain chain of custody.",
    },
    {
      step: 2,
      title: "Integrity Verification",
      description: "Creating MD5 hashes to verify evidence integrity throughout the investigation.",
    },
    {
      step: 3,
      title: "Metadata Extraction",
      description: "Extracting metadata from files using ExifTool and other forensic tools.",
    },
    {
      step: 4,
      title: "Timeline Analysis",
      description: "Reconstructing event timelines using timestamp and GPS data analysis.",
    },
    {
      step: 5,
      title: "Documentation",
      description: "Creating comprehensive forensic reports with findings and supporting evidence.",
    },
  ],
};

export const githubInfo = {
  profile: "https://github.com/DeepakG-077",
  note: "Repository data is maintained in a configuration file for easy updates.",
};

export const contact = {
  title: "Get In Touch",
  description: "I'm open to opportunities in digital forensics, cybersecurity, and incident response.",
  email: "deepakgoud9844@gmail.com",
  location: "Pune, Maharashtra, India",
};

export const skills: Record<string, string[]> = {
  "Digital Forensics & DFIR": [
    "FTK Imager",
    "ExifTool",
    "Chain of Custody",
    "Disk & Evidence Imaging",
    "SHA-256 / MD5 Hashing",
    "Timeline Reconstruction",
    "ISO/IEC 27037 & NIST SP 800-61",
  ],
  "Malware & Threat Analysis": [
    "Static & Dynamic Analysis",
    "VirusTotal API",
    "URLScan.io",
    "Cuckoo Sandbox",
    "IoC Correlation (MISP)",
    "Phishing Pattern Triage",
    "Nmap",
  ],
  "Security Engineering": [
    "JWT Authentication",
    "bcrypt Password Hashing",
    "RBAC Middleware",
    "Parameterized SQL Queries",
    "Application Hardening",
    "Threat Logging & Monitoring",
  ],
  "Development & Databases": [
    "Python",
    "Flask",
    "Next.js",
    "TypeScript",
    "React",
    "Java (Android)",
    "MongoDB",
    "SQLite",
  ],
};

export const webDevProjects = [
  {
    title: "Traveloop",
    image: "/traveloop-preview.png",
    type: "Full-Stack AI Travel OS & Web Platform",
    technology: ["Next.js", "TypeScript", "Tailwind CSS", "Flask", "JWT Auth", "SQLite"],
    description: "Full-stack travel planning web application featuring multi-city itinerary builders, live budget tracking, and hardened JWT + bcrypt authentication.",
    highlights: [
      "Responsive Next.js & TypeScript frontend architecture",
      "RESTful Flask backend with SQLite persistence",
      "Secure JWT session handling and bcrypt password hashing",
      "Interactive trip itinerary and budget workflows",
    ],
    liveLink: "https://traveloop-app.vercel.app",
    githubLink: "",
  },
  {
    title: "Personal Cyber & Dev Portfolio",
    image: "/portfolio-preview.png",
    type: "Interactive Next.js 14 Portfolio & Particle Engine",
    technology: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "HTML5 Canvas"],
    description: "Custom-engineered dark-mode portfolio combining an interactive HTML5 canvas particle wave, smooth Lenis scrolling, and modular project showcases.",
    highlights: [
      "Custom 60fps interactive HTML5 Canvas dot-wave background",
      "Modular TypeScript data architecture with static pre-rendering",
      "Responsive grid layouts and custom SVG monogram branding",
    ],
    liveLink: "https://deepak-goud-portfolio.vercel.app",
    githubLink: "https://github.com/DeepakG-077/deepak-goud-portfolio",
  },
  {
    projectType: "ANDROID WORKFORCE & ATTENDANCE APPLICATION",
    title: "Pradeep-Enterprises-WorkForce-Manager",
    image: "/pradeep-workforce-preview.png",
    type: "Native Android Field Workforce & Operations App",
    technology: ["Android (Java/Kotlin)", "REST API", "Role-Based Auth", "Material UI"],
    description: "Native Android mobile application built for Pradeep Enterprises to streamline employee attendance tracking, shift management, role-based Admin/Employee sign-in, and daily field workforce operations.",
    highlights: [
      "Dual-role Admin and Employee authentication connected to a cloud workforce API",
      "Real-time attendance check-in, shift tracking, and automated work-hour logs",
      "Centralized staff directory and task assignment for on-site operational control",
      "Mobile-first interface replacing manual attendance registers with digital records",
    ],
    liveLink: "",
    githubLink: "https://github.com/DeepakG-077/Pradeep-Enterprises-WorkForce-Manager",
  },
  {
    title: "Buisness-GST-Bill-Generator",
    image: "/gst-bill-preview.png",
    type: "Automated GST Invoicing & Tax Billing Web Application",
    technology: ["JavaScript", "HTML5", "CSS3", "GST Tax Engine", "PDF Export"],
    description: "Web-based GST billing and invoice generator that automates CGST, SGST, and IGST tax calculations, itemized product billing, and print-ready invoice generation.",
    highlights: [
      "Automated CGST/SGST/IGST tax slab calculations",
      "Dynamic itemized billing with real-time totals",
      "Instant print-ready and PDF invoice export",
      "Clean, fast browser-based billing workflow",
    ],
    liveLink: "",
    githubLink: "https://github.com/DeepakG-077/Buisness-GST-Bill-Generator",
  },
];
