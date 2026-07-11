export const resumeData = {
  personal: {
    name: "Rudra Verma",
    title: "Software Engineer & Cybersecurity Enthusiast",
    subtitle: "B.Tech CS @ Bennett University · GPA 9.16",
    location: "Roorkee, Uttarakhand",
    phone: "+917302883788",
    email: "Rudraverma2612@gmail.com",
    linkedin: "https://linkedin.com/in/rudra-verma",
    github: "https://github.com/rudraverma",
    tagline: "Building secure systems and intelligent machines — one exploit at a time.",
    ascii: `
  ██████╗ ██╗   ██╗██████╗ ██████╗  █████╗ 
  ██╔══██╗██║   ██║██╔══██╗██╔══██╗██╔══██╗
  ██████╔╝██║   ██║██║  ██║██████╔╝███████║
  ██╔══██╗██║   ██║██║  ██║██╔══██╗██╔══██║
  ██║  ██║╚██████╔╝██████╔╝██║  ██║██║  ██║
  ╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝`,
  },

  education: [
    {
      school: "Bennett University",
      degree: "B.Tech – Computer Science",
      location: "Greater Noida, UP",
      period: "Expected June 2027",
      gpa: "9.16/10",
      coursework: ["LSP", "DSA", "Data Analysis", "Software Engineering", "Operating Systems", "Algorithms", "Artificial Intelligence"],
      icon: "🎓",
    },
    {
      school: "Ambition Public School",
      degree: "12th Standard",
      location: "Jhabrera, UK",
      period: "Apr 2022 – Jul 2023",
      gpa: "87.6%",
      coursework: [],
      icon: "📚",
    },
  ],

  experience: [
    {
      company: "Devslane – Escecion Technologies Pvt. Ltd",
      role: "Software Engineer Intern & Trainee",
      location: "Dehradun, UK",
      period: "June 2025 – Present",
      type: "Full-time",
      color: "cyan",
      bullets: [
        "Completed intensive training on JavaScript, frontend engineering, API integration & responsive UI development.",
        "Built reusable, modular UI components adhering to industry-standard practices for clean code and performance.",
        "Integrated REST APIs with robust state handling, improving UX across active client-facing modules.",
        "Collaborated with senior engineers in Agile sprints — feature development, debugging, code reviews & architecture.",
      ],
      stack: ["JavaScript", "React", "REST APIs", "Agile"],
    },
    {
      company: "Weber Innovations (Deep-Tech Startup)",
      role: "Senior Associate – Business Research & Analysis",
      location: "Greater Noida, UP",
      period: "Sept 2025 – Nov 2025",
      type: "Contract",
      color: "purple",
      bullets: [
        "Researched 15+ graphene applications across Defense, Aerospace, Batteries & Electronics for technical decision-making.",
        "Conducted market studies covering 10+ competitor companies, delivering insights used in early-stage strategy.",
        "Worked directly with the founding team — experimentation, documentation & accelerating research cycles by 20%.",
      ],
      stack: ["Market Research", "Deep Tech", "Strategy", "Graphene"],
    },
  ],

  projects: [
    {
      name: "NNN-CVE",
      tagline: "Nmap Nikto Nessus CVE Classification & Vulnerability Prioritization",
      description: "ML-driven CVE classification system processing 25,000+ real-world CVEs using NLP and vectorization pipelines.",
      bullets: [
        "Built ML-driven CVE classification system processing 25,000+ real-world CVEs using NLP & vectorization (TF-IDF, Word2Vec, BERT).",
        "Achieved 92%+ accuracy classifying vulnerabilities into CWE categories & severity buckets via deep learning.",
        "Implemented automated scoring logic to estimate exploitability and prioritize high-risk CVEs for SOC workflows.",
      ],
      stack: ["Python", "scikit-learn", "PyTorch", "NLP", "Pandas", "CVE/NVD"],
      category: "cybersecurity",
      color: "cyan",
      github: "https://github.com/rudraverma",
      icon: "🛡️",
      stats: { accuracy: "92%+", cves: "25K+", models: "3" },
    },
    {
      name: "MALSIS-CVE",
      tagline: "Automated Malware Behavior Analysis & CVE/ATT&CK Mapping System",
      description: "End-to-end malware analysis pipeline mapping behaviors to MITRE ATT&CK techniques and CVEs.",
      bullets: [
        "Built end-to-end malware analysis pipeline using Cuckoo Sandbox to extract behavioral IOCs from dynamic execution.",
        "Implemented MITRE ATT&CK mapping via fuzzy matching and TF-IDF + cosine similarity for CVE correlation.",
        "Generated automated HTML reports linking malware behavior → ATT&CK techniques → top-matched CVEs with risk scoring.",
      ],
      stack: ["Python", "Cuckoo Sandbox", "NVD API", "MITRE ATT&CK", "TF-IDF", "Jinja2"],
      category: "cybersecurity",
      color: "pink",
      github: "https://github.com/rudraverma",
      icon: "🦠",
      stats: { pipeline: "E2E", mapping: "ATT&CK", reports: "Auto" },
    },
    {
      name: "Krishi Kawach",
      tagline: "AI-Driven Crop Disease Identification Platform with Integrated Marketplace",
      description: "Full-stack AI platform supporting 40+ crop diseases with 95%+ accuracy.",
      bullets: [
        "Built AI system supporting 40+ crop diseases, 95%+ accuracy using CNN/EfficientNet models with a Flask API.",
        "Developed multi-module platform (static homepage + React rainfall app + ML backend) with <2s response time.",
        "Deployed on Vercel with modular architecture across 3 project modules — crop disease, rainfall, static UI.",
      ],
      stack: ["Python", "Flask", "TensorFlow", "React.js", "OpenCV", "Vercel"],
      category: "ai-ml",
      color: "green",
      github: "https://github.com/rudraverma",
      icon: "🌾",
      stats: { accuracy: "95%+", diseases: "40+", latency: "<2s" },
    },
    {
      name: "Autism Detection System",
      tagline: "AI-Based Autism Screening with Face & Age Detection",
      description: "FastAPI pipeline integrating 3+ models for early autism screening with sub-1.5s inference.",
      bullets: [
        "Implemented FastAPI pipeline integrating 3+ models (face detection, age estimation, ViT-based ASD classifier) with <1.5s E2E inference.",
        "Deployed using Docker & Google Cloud, reducing model load time by 40% & improving API latency by 30%.",
        "Built prediction + annotation APIs for web and mobile apps, supporting 100+ test images with high stability.",
      ],
      stack: ["Python", "FastAPI", "PyTorch", "OpenCV", "Docker", "GCP"],
      category: "ai-ml",
      color: "purple",
      github: "https://github.com/rudraverma",
      icon: "🧠",
      stats: { inference: "<1.5s", latency: "-30%", images: "100+" },
    },
  ],

  skills: {
    languages: ["C++", "Python", "Java", "C", "Bash Scripting"],
    security: ["Metasploit", "Nmap", "OpenSSL", "John the Ripper", "Burp Suite", "Wireshark"],
    tools: ["Docker", "GitHub", "Bitbucket", "Atlassian Jira", "Trello Board"],
    ml: ["PyTorch", "Keras", "Scikit-learn", "OpenCV", "NLP"],
    web: ["React.js", "JavaScript", "REST APIs", "HTML/CSS", "Flask", "FastAPI"],
    cloud: ["Google Cloud Platform", "Vercel"],
  },

  certifications: [
    {
      name: "Certified Ethical Hacker (CEH)",
      issuer: "EC-Council",
      icon: "⚔️",
      color: "pink",
      year: "2025",
    },
    {
      name: "Google Cybersecurity",
      issuer: "Google / Coursera",
      icon: "🔒",
      color: "cyan",
      year: "2024",
      link: "#",
    },
    {
      name: "Software Engineering",
      issuer: "IIT Kharagpur / NPTEL",
      icon: "💻",
      color: "purple",
      year: "2024",
      link: "#",
    },
    {
      name: "Accelerated Computing",
      issuer: "NVIDIA",
      icon: "⚡",
      color: "green",
      year: "2024",
      link: "#",
    },
  ],

  sideQuests: [
    {
      title: "The Bug Whisperer",
      description: "Once fixed a bug by staring at the code for 45 minutes. The bug surrendered.",
      icon: "🐛",
      xp: 420,
      unlocked: true,
    },
    {
      title: "Stack Overflow Pilgrim",
      description: "Visited Stack Overflow more times than a priest visits church. No shame.",
      icon: "📿",
      xp: 999,
      unlocked: true,
    },
    {
      title: "Midnight Coder",
      description: "Consistently writes the best code after 2 AM. Correlation? Definitely.",
      icon: "🌙",
      xp: 777,
      unlocked: true,
    },
    {
      title: "Git Blame Survivor",
      description: "Found out the bad code was written by yourself from 3 months ago. Character development.",
      icon: "🫠",
      xp: 314,
      unlocked: true,
    },
    {
      title: "Ethical Hacker",
      description: "Certified to break things legally. Parents still don't understand what that means.",
      icon: "⚔️",
      xp: 1337,
      unlocked: true,
    },
    {
      title: "Terminal Wizard",
      description: "Opens 17 terminal tabs simultaneously and somehow keeps track of all of them.",
      icon: "🧙",
      xp: 500,
      unlocked: false,
    },
  ],

  funFacts: [
    "Trained an ML model on 25,000+ CVEs. It now has commitment issues. 🤖",
    "Used Cuckoo Sandbox to analyze malware. Sandbox survived. Mostly. 🦆",
    "Deployed to Vercel so many times it sends birthday cards. ▲",
    "Can explain MITRE ATT&CK to anyone. Whether they want to hear it or not. 🗡️",
    "Has a GPA of 9.16 and a coffee dependency of ∞. ☕",
    "My code is 50% logic, 50% prayers to the compiler. 🙏",
  ],
};

export type ResumeData = typeof resumeData;
