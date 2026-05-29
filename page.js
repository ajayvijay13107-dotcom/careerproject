"use client";

import { useState, useEffect, useRef } from "react";

// ==========================================================================
// Static Constant Collections & Blueprints
// ==========================================================================
const EVENTS_DATA = [
  { id: "evt-1", title: "Global Cloud Engineering Hackathon", type: "hackathon", date: "June 15, 2026", desc: "Build automated self-healing APIs. Win prizes and network with AWS and Azure recruiters.", attendees: "1,240 registered", careers: ["Site Reliability Engineer", "Software Engineer"] },
  { id: "evt-2", title: "dbt Analytics & SQL Modeling Challenge", type: "hackathon", date: "June 24, 2026", desc: "Transform messy raw telemetry tables into clean dimensional metrics schema. Evaluated on pipeline speed.", attendees: "840 registered", careers: ["Analytics Engineer", "Data Analyst"] },
  { id: "evt-3", title: "Design Sprint: Futuristic HUD Interfaces", type: "hackathon", date: "July 02, 2026", desc: "Prototype a sci-fi cockpit telemetry visualization. Best dark mode glass UI wins Figma Pro licenses.", attendees: "950 registered", careers: ["Product Designer", "UI Designer"] },
  { id: "evt-4", title: "DevRel Workshop: Writing API Tutorials", type: "workshop", date: "June 18, 2026", desc: "Interactive session detailing how to explain advanced auth tokens and container parameters.", attendees: "320 registered", careers: ["Developer Advocate"] },
  { id: "evt-5", title: "Site Reliability Automation Workshop", type: "workshop", date: "July 12, 2026", desc: "Step-by-step guidance on writing bash automations and setup of Prometheus metrics trackers.", attendees: "450 registered", careers: ["Site Reliability Engineer"] },
  { id: "evt-6", title: "SQL & Analytics Optimization Webinar", type: "webinar", date: "June 10, 2026", desc: "Live walkthrough of database index parameters and data caching strategies.", attendees: "1,500 registered", careers: ["Analytics Engineer", "Data Analyst"] }
];

const PROJECT_BLUEPRINTS = {
  "Site Reliability Engineer": [
    { title: "Docker Container Health Scraper", desc: "Build a Python CLI script that queries docker stats engine API, parses memory/network utilization, and structures anomalies directly to a Redis logs broker.", difficulty: "Medium", duration: "2 weeks" },
    { title: "Self-Healing Reverse Proxy Gateway", desc: "Configure an Nginx routing server linked to a Bash watchdog daemon. When latency drops below 200ms, automatically recycle auxiliary cache pools.", difficulty: "Hard", duration: "3 weeks" }
  ],
  "Analytics Engineer": [
    { title: "F1 Tyre Degradation Modeling ETL", desc: "Design a dbt pipeline converting high-frequency racing wear CSVs into structured star-schema metrics tables inside PostgreSQL.", difficulty: "Medium", duration: "2 weeks" },
    { title: "Automated Schema Quality Auditor", desc: "Write dbt tests that evaluate database primary/foreign key linkages and alert discord webhooks on row mismatch drift.", difficulty: "Hard", duration: "3 weeks" }
  ],
  "Developer Advocate": [
    { title: "Interactive Node API CLI Sandbox", desc: "Create an open-source terminal CLI showing interactive API query blocks. Document layout configurations and post on GitHub.", difficulty: "Easy", duration: "1 week" },
    { title: "Futuristic Headless CMS Video Guide", desc: "Design a React demo app displaying headless CMS tokens and record a detailed 5-minute documentation video.", difficulty: "Medium", duration: "2 weeks" }
  ],
  "Product Designer": [
    { title: "Clinical Surgeon HUD Layout Specs", desc: "Design a Figma interface system for heart-rate monitoring dashboard screens utilizing design tokens spacing variables.", difficulty: "Medium", duration: "2 weeks" },
    { title: "Zero-Gravity Space Console UI Flow", desc: "Prototype Astronaut cockpit alert modules in Figma, including micro-interactions and dark/light high-contrast states.", difficulty: "Hard", duration: "3 weeks" }
  ],
  "Product Ops Specialist": [
    { title: "Scrum Throughput Bottleneck Tracker", desc: "Build a spreadsheet analytics report calculating developers sprint velocities and parsing sprint delay logs.", difficulty: "Easy", duration: "1 week" }
  ],
  "Software Engineer": [
    { title: "JWT Auth Middleware Portal", desc: "Construct a clean Next.js node application managing secure cookie tokens authorization and CRUD persistent records.", difficulty: "Medium", duration: "2 weeks" },
    { title: "Redis Cache Query Booster API", desc: "Deploy a Node/Express API mapping database query responses into local Redis memory layers to accelerate loading cycles.", difficulty: "Hard", duration: "3 weeks" }
  ]
};

export default function Home() {
  // ==========================================
  // React State Binds (Branched Flow Model)
  // ==========================================
  const [currentScreen, setCurrentScreen] = useState("auth"); // auth | onboarding | dashboard
  const [activePanel, setActivePanel] = useState("overview");

  // Onboarding States
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [fullName, setFullName] = useState("Vijay Kumar");
  const [age, setAge] = useState(22);
  const [highestQual, setHighestQual] = useState("Bachelor's Degree");
  const [userType, setUserType] = useState("student"); // student | fresher

  // Student Questionnaire
  const [studentQual, setStudentQual] = useState("Bachelor's Degree");
  const [studentStream, setStudentStream] = useState("Computer Science");
  const [studentInterest, setStudentInterest] = useState("Site Reliability Engineer");
  const [studentSkills, setStudentSkills] = useState("Programming, Logic, Git");

  // Fresher Questionnaire
  const [fresherQual, setFresherQual] = useState("Bachelor's Degree");
  const [fresherStream, setFresherStream] = useState("Information Technology");
  const [fresherSkills, setFresherSkills] = useState("SQL, Database query, Analytics");
  const [fresherSector, setFresherSector] = useState("Technology");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Common Profile Career States
  const [selectedCareer, setSelectedCareer] = useState("Site Reliability Engineer");
  const [careerInfo, setCareerInfo] = useState({
    type: "niche",
    description: "Ensure infrastructure uptime, service reliability, and latency scaling. Combines software development with systems operation to build self-healing cloud resources.",
    demand: "Critical (9.6/10)",
    salary: "$148,000",
    salaryBreakdown: { base: "$122,000", equity: "$18,000", bonus: "$8,000" },
    skills: "Linux/CLI, Cloud (AWS), Python, Git",
    verdict: "Optimal Career Fit",
    gapAnalysis: { have: ["Programming Core"], need: ["Linux Commands"] },
    tasks: [],
    scopeData: [100, 110, 130, 150, 180],
    interviewQuestions: ["Sample Question 1", "Sample Question 2", "Sample Question 3"]
  });

  // UI Interactive Elements
  const [tasksCompleted, setTasksCompleted] = useState({});
  const [registeredEvents, setRegisteredEvents] = useState({});
  const [toast, setToast] = useState({ show: false, message: "" });
  const [selectedNodeDetails, setSelectedNodeDetails] = useState(null);

  // Chatbot Console States
  const [chatbotInput, setChatbotInput] = useState("");
  const [chatbotLog, setChatbotLog] = useState([
    { sender: "bot", text: "Welcome to Aura's Career Counselor hub! Ask me any questions regarding roadmaps, fusions, resumes, or managing workplace pressure." }
  ]);
  const [chatbotLoading, setChatbotLoading] = useState(false);

  // Gamification Rewards States
  const [gamifyLevel, setGamifyLevel] = useState("Intern");
  const [gamifyXP, setGamifyXP] = useState(60);
  const [gamifyBadges, setGamifyBadges] = useState(["Aura Gate Calibrated"]);

  // Stress Simulator States
  const [stressSimState, setStressSimState] = useState("inactive"); // inactive | running | completed
  const [stressQuestionIdx, setStressQuestionIdx] = useState(0);
  const [stressTimerVal, setStressTimerVal] = useState(120);
  const [stressScore, setStressScore] = useState(30);
  const [projectProgress, setProjectProgress] = useState(0);
  const [stressChat, setStressChat] = useState([]);
  const [stressDiagnostic, setStressDiagnostic] = useState({ quotient: 0, profile: "Calibrating", advice: "" });
  const stressTimerRef = useRef(null);

  // Resume Parsing & Resume Craft States
  const [resumeAnalyzerData, setResumeAnalyzerData] = useState(null);
  const [missingSkillsTasks, setMissingSkillsTasks] = useState([]);
  const [masteredMissingTasks, setMasteredMissingTasks] = useState({});

  // Company Recommender States
  const [companiesList, setCompaniesList] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Virtual Interview Simulator (Oral Speech Narration)
  const [interviewQuestions, setInterviewQuestions] = useState([]);
  const [interviewStep, setInterviewStep] = useState(0); // 0: not started, 1-6: questions, 7: completed
  const [interviewAnswering, setInterviewAnswering] = useState(false);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [webcamError, setWebcamError] = useState(false);
  const [speechSynthesisActive, setSpeechSynthesisActive] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [interviewScores, setInterviewScores] = useState({ comms: 0, correct: 0, struct: 0, perfectness: 0 });

  // Passion Match Aligner States
  const [passionBackground, setPassionBackground] = useState("Coding & Scripting");
  const [passionDomain, setPassionDomain] = useState("Motorsport");
  const [passionResult, setPassionResult] = useState(null);
  const [customProjectBlueprints, setCustomProjectBlueprints] = useState(null);

  // DOM Refs
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const mediaStreamRef = useRef(null);

  // ==========================================
  // Helper: Toast alerts
  // ==========================================
  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000);
  };

  // ==========================================
  // Text-To-Speech Narration Utility
  // ==========================================
  const speakNarrative = (text) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onstart = () => setSpeechSynthesisActive(true);
      utterance.onend = () => setSpeechSynthesisActive(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  // ==========================================
  // API triggers
  // ==========================================
  const triggerOnboardAPI = async (payload) => {
    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "onboard", data: payload })
      });
      const data = await res.json();
      if (data.success) {
        setSelectedCareer(data.selectedCareer);
        setCareerInfo(data.info);
        setTasksCompleted({});
        setMasteredMissingTasks({});
        setCustomProjectBlueprints(null);
        setInterviewStep(0);
        setInterviewScores({ comms: 0, correct: 0, struct: 0, perfectness: 0 });

        // Sync matched companies in background
        triggerCompanySync(data.selectedCareer);

        // If Fresher with file, auto trigger Resume Analyzer call
        if (userType === "fresher" && uploadedFile) {
          triggerResumeAnalyzer(data.selectedCareer);
        }

        setCurrentScreen("dashboard");
        triggerToast(`Career calibration configured: ${data.selectedCareer}`);
      }
    } catch (e) {
      console.error(e);
      triggerToast("Onboarding connection handshake failed.");
    }
  };

  const triggerCompanySync = async (career) => {
    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "get-companies", data: { career } })
      });
      const data = await res.json();
      if (data.success) {
        setCompaniesList(data.companies);
        setSelectedCompany(data.companies[0] || null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const triggerResumeAnalyzer = async (career) => {
    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "analyze-resume",
          data: {
            name: fullName,
            fileName: uploadedFile?.name || "resume.pdf",
            sector: fresherSector,
            skills: fresherSkills
          }
        })
      });
      const data = await res.json();
      if (data.success) {
        setResumeAnalyzerData(data);
        setMissingSkillsTasks(data.tasks);
        triggerToast("AI resume parser has audited skills gaps.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const triggerPassionAlignment = async () => {
    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "passion-align",
          data: { skill: passionBackground, domain: passionDomain }
        })
      });
      const data = await res.json();
      if (data.success) {
        setPassionResult(data.fusion);
        triggerToast("Career fusion roadmap compiled.");
      }
    } catch (e) {
      console.error(e);
      triggerToast("Error mapping career fusions.");
    }
  };

  const handleAdoptFusionPathway = () => {
    if (!passionResult) return;

    setSelectedCareer(passionResult.role);

    // Construct careerInfo for the dashboard
    const salaryVal = passionResult.scope?.[4] ? `$${passionResult.scope[4]},000` : "$120,000";
    const salaryBase = passionResult.scope?.[4] ? `$${Math.round(passionResult.scope[4] * 0.8)},000` : "$96,000";
    const salaryEquity = passionResult.scope?.[4] ? `$${Math.round(passionResult.scope[4] * 0.12)},000` : "$12,000";
    const salaryBonus = passionResult.scope?.[4] ? `$${Math.round(passionResult.scope[4] * 0.08)},000` : "$8,000";

    setCareerInfo({
      type: "niche",
      description: passionResult.desc,
      demand: passionResult.growth,
      salary: salaryVal,
      salaryBreakdown: { base: salaryBase, equity: salaryEquity, bonus: salaryBonus },
      skills: passionBackground,
      verdict: "Optimal Passion Fusion",
      verdictDesc: `Fusing your ${passionBackground} skillset with your interest in ${passionDomain} provides a unique competitive edge in the market.`,
      gapAnalysis: passionResult.gapAnalysis,
      tasks: passionResult.tasks,
      scopeData: passionResult.scope,
      interviewQuestions: passionResult.interviewQuestions
    });

    setCustomProjectBlueprints(passionResult.projects);
    setCompaniesList(passionResult.companies || []);
    setSelectedCompany(passionResult.companies?.[0] || null);

    // Reset checklists for the new tasks
    setTasksCompleted({});
    setMasteredMissingTasks({});

    // Route to overview page
    setActivePanel("overview");

    triggerToast(`Dashboard calibrated to ${passionResult.role}!`);
  };

  const triggerChatbotResponse = async () => {
    if (!chatbotInput.trim()) return;
    const userMsg = chatbotInput;
    setChatbotLog(prev => [...prev, { sender: "user", text: userMsg }]);
    setChatbotInput("");
    setChatbotLoading(true);
    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chatbot",
          data: { message: userMsg, career: selectedCareer, userType }
        })
      });
      const data = await res.json();
      if (data.success) {
        setChatbotLog(prev => [...prev, { sender: "bot", text: data.reply }]);
        speakNarrative(data.reply);
      }
    } catch (e) {
      console.error(e);
      setChatbotLog(prev => [...prev, { sender: "bot", text: "Chat network offline." }]);
    } finally {
      setChatbotLoading(false);
    }
  };

  // ==========================================
  // SPA Screen Navigations
  // ==========================================
  const handleLogin = (e) => {
    e.preventDefault();
    setCurrentScreen("onboarding");
    triggerToast("Identity gate validated.");
  };

  const handleOnboardingNext = () => {
    if (onboardingStep === 3) {
      // Step 3 selects student/fresher branch
      setOnboardingStep(4);
    } else if (onboardingStep === 4) {
      // Process onboarding completion
      if (userType === "student") {
        triggerOnboardAPI({
          userType: "student",
          highestQualification: highestQual,
          stream: studentStream,
          interestedCareer: studentInterest,
          skills: studentSkills
        });
      } else {
        triggerOnboardAPI({
          userType: "fresher",
          highestQualification: highestQual,
          stream: fresherStream,
          skills: fresherSkills,
          sector: fresherSector
        });
      }
    } else {
      setOnboardingStep(onboardingStep + 1);
    }
  };

  const handleOnboardingBack = () => {
    if (onboardingStep > 1) {
      setOnboardingStep(onboardingStep - 1);
    }
  };

  const resetOnboarding = () => {
    setCurrentScreen("onboarding");
    setOnboardingStep(1);
    setActivePanel("overview");
    setTasksCompleted({});
    setMasteredMissingTasks({});
    setRegisteredEvents({});
    setStressSimState("inactive");
    setInterviewStep(0);
    setInterviewScores({ comms: 0, correct: 0, struct: 0, perfectness: 0 });
    setGamifyXP(60);
    setGamifyLevel("Intern");
    setGamifyBadges(["Aura Gate Calibrated"]);
    setResumeAnalyzerData(null);
    setUploadedFile(null);
    setCustomProjectBlueprints(null);
  };

  // ==========================================
  // File Uploader Simulation (Resume Drag)
  // ==========================================
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      setTimeout(() => {
        setUploadedFile(file);
        setIsUploading(false);
        triggerToast(`Uploaded: ${file.name}`);
      }, 1200);
    }
  };

  // ==========================================
  // Force-Directed Graph Logic (Canvas)
  // ==========================================
  useEffect(() => {
    if (activePanel !== "overview" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const rect = canvas.parentNode.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height || 380;

    // Define Node clusters
    const baseSkills = ["Python", "SQL", "Figma", "Git", "Agile"];
    let nodesList = baseSkills.map((s, idx) => {
      const angle = (idx / baseSkills.length) * Math.PI * 2;
      return {
        id: s,
        label: s,
        type: "skill",
        x: canvas.width / 2 + Math.cos(angle) * 120,
        y: canvas.height / 2 + Math.sin(angle) * 120,
        vx: 0,
        vy: 0,
        radius: 32,
        color: "#3b82f6"
      };
    });

    const roles = [
      { id: "Site Reliability Engineer", type: "niche", skills: ["Git", "Python"], color: "#10b981", desc: "Uptime automation and scaling.", demand: "Critical (9.6)", salary: "$148K" },
      { id: "Analytics Engineer", type: "niche", skills: ["SQL", "Python"], color: "#10b981", desc: "dbt configurations and analytical workflows.", demand: "Excellent (9.2)", salary: "$134K" },
      { id: "Developer Advocate", type: "niche", skills: ["Git", "Python"], color: "#10b981", desc: "Technical public community and writing guides.", demand: "Very High (8.9)", salary: "$128K" },
      { id: "Product Designer", type: "niche", skills: ["Figma"], color: "#10b981", desc: "UI user flows prototyping layouts.", demand: "Steady (8.7)", salary: "$116K" },
      { id: "Product Ops Specialist", type: "niche", skills: ["Agile"], color: "#10b981", desc: "Release delivery tracking.", demand: "Emerging (8.2)", salary: "$104K" },
      { id: "Software Engineer", type: "traditional", skills: ["Git", "Python"], color: "#f59e0b", desc: "Generalist code modules.", demand: "Moderate (7.8)", salary: "$112K" }
    ];

    roles.forEach((r, idx) => {
      const angle = (idx / roles.length) * Math.PI * 2 + Math.PI / 6;
      nodesList.push({
        id: r.id,
        label: r.id,
        type: r.type,
        x: canvas.width / 2 + Math.cos(angle) * 220,
        y: canvas.height / 2 + Math.sin(angle) * 220,
        vx: 0,
        vy: 0,
        radius: r.type === "niche" ? 38 : 35,
        color: r.color,
        desc: r.desc,
        demand: r.demand,
        salary: r.salary,
        skillsReq: r.skills
      });
    });

    const linksList = [];
    roles.forEach(rn => {
      rn.skills.forEach(skillNeeded => {
        const source = nodesList.find(n => n.id === skillNeeded);
        const target = nodesList.find(n => n.id === rn.id);
        if (source && target) {
          linksList.push({ source, target });
        }
      });
    });

    let draggedNode = null;
    let selectedNode = nodesList.find(n => n.id === selectedCareer);

    const getCoords = (e) => {
      const bounding = canvas.getBoundingClientRect();
      return {
        x: e.clientX - bounding.left,
        y: e.clientY - bounding.top
      };
    };

    const handleMouseDown = (e) => {
      const pos = getCoords(e);
      let hit = null;
      for (let i = nodesList.length - 1; i >= 0; i--) {
        const n = nodesList[i];
        const dx = pos.x - n.x;
        const dy = pos.y - n.y;
        if (dx * dx + dy * dy < n.radius * n.radius) {
          hit = n;
          break;
        }
      }
      if (hit) {
        draggedNode = hit;
        selectedNode = hit;
        if (hit.type !== "skill") {
          setSelectedCareer(hit.id);
          setSelectedNodeDetails(hit);

          // Fetch exact data sync directly
          fetch("/api/aura", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "onboard", data: { career: hit.id } })
          }).then(res => res.json()).then(data => {
            if (data.success) {
              setCareerInfo(data.info);
              triggerCompanySync(hit.id);
              if (userType === "fresher" && uploadedFile) {
                triggerResumeAnalyzer(hit.id);
              }
            }
          });
        }
      }
    };

    const handleMouseMove = (e) => {
      if (!draggedNode) return;
      const pos = getCoords(e);
      draggedNode.x = pos.x;
      draggedNode.y = pos.y;
      draggedNode.vx = 0;
      draggedNode.vy = 0;
    };

    const handleMouseUp = () => { draggedNode = null; };

    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseup", handleMouseUp);

    let frameId;
    const animate = () => {
      const k = 0.04;
      const repulse = 600;

      // Charge repulsion
      for (let i = 0; i < nodesList.length; i++) {
        for (let j = i + 1; j < nodesList.length; j++) {
          const n1 = nodesList[i];
          const n2 = nodesList[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < 200) {
            const force = repulse / (dist * dist);
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            if (n1 !== draggedNode) { n1.vx -= fx; n1.vy -= fy; }
            if (n2 !== draggedNode) { n2.vx += fx; n2.vy += fy; }
          }
        }
      }

      // Springs
      linksList.forEach(link => {
        const dx = link.target.x - link.source.x;
        const dy = link.target.y - link.source.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = (dist - 140) * k;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        if (link.source !== draggedNode) { link.source.vx += fx; link.source.vy += fy; }
        if (link.target !== draggedNode) { link.target.vx -= fx; link.target.vy -= fy; }
      });

      // Drag gravity
      nodesList.forEach(node => {
        if (node === draggedNode) return;
        node.vx -= (node.x - canvas.width / 2) * 0.005;
        node.vy -= (node.y - canvas.height / 2) * 0.005;
        node.vx *= 0.85;
        node.vy *= 0.85;
        node.x += node.vx;
        node.y += node.vy;
      });

      // Clear
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Links
      ctx.lineWidth = 1.5;
      linksList.forEach(link => {
        const isHighlight = selectedNode === link.source || selectedNode === link.target;
        ctx.strokeStyle = isHighlight ? "rgba(99, 102, 241, 0.6)" : "rgba(15, 23, 42, 0.08)";
        ctx.beginPath();
        ctx.moveTo(link.source.x, link.source.y);
        ctx.lineTo(link.target.x, link.target.y);
        ctx.stroke();
      });

      // Nodes
      nodesList.forEach(node => {
        const isSel = selectedNode === node;
        const isRecommended = node.id === selectedCareer;

        if (isRecommended) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(16, 185, 129, 0.1)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? "rgba(99, 102, 241, 0.12)" : "#ffffff";
        ctx.fill();
        ctx.strokeStyle = node.color;
        ctx.lineWidth = isSel ? 3.5 : 1.5;
        ctx.stroke();

        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const words = node.label.split(" ");
        if (words.length > 1 && node.radius > 32) {
          ctx.fillText(words[0], node.x, node.y - 6);
          ctx.fillText(words.slice(1).join(" "), node.x, node.y + 8);
        } else {
          ctx.fillText(node.label, node.x, node.y);
        }
      });

      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseup", handleMouseUp);
    };
  }, [activePanel, selectedCareer]);

  // ==========================================
  // Stress Simulator Logic & Gamification
  // ==========================================
  const startStressSimulation = () => {
    setStressSimState("running");
    setStressQuestionIdx(0);
    setStressScore(30);
    setProjectProgress(0);
    setStressTimerVal(120);

    const projTitle = userType === "student" ? "Undergraduate Portfolio Portal Crash" : "Enterprise Telemetry Microservices Gateway Failure";
    setStressChat([
      { sender: "System Diagnostics", type: "system", message: `INITIALIZED WORKPLACE INCIDENT: ${projTitle}. Server response is dropping blocks. Resolve immediately.` }
    ]);

    if (stressTimerRef.current) clearInterval(stressTimerRef.current);
    stressTimerRef.current = setInterval(() => {
      setStressTimerVal((prev) => {
        if (prev <= 1) {
          clearInterval(stressTimerRef.current);
          endStressSim(80, 40);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const getActiveStressStepData = () => {
    const simSteps = [
      {
        sender: "Manager Ping", type: "manager", message: "URGENT: CFO complains telemetry metrics show timeout loops. Cut the latency!",
        choices: [
          { text: "Disable security filters and force cache bypass.", stress: 25, progress: 10, msg: "Bypass forced. Security flags alert breaches!" },
          { text: "Increase database replication threads and enable query batch checks.", stress: 5, progress: 35, msg: "Replication threads compiled. Latency stabilized." }
        ]
      },
      {
        sender: "ALERT", type: "system", message: "CRITICAL: Database logs CPU spiking to 99%. Incoming connection requests stack.",
        choices: [
          { text: "Double cloud memory allocation variables and skip test audits.", stress: 30, progress: 15, msg: "RAM scaled. Memory leaks continue." },
          { text: "Queue requests, throttle connections, and load cached playback dashboard.", stress: 8, progress: 35, msg: "Cache enabled. CPU load stabilized to 45%." }
        ]
      }
    ];
    return simSteps[stressQuestionIdx] || null;
  };

  const handleStressChoice = async (choice) => {
    setStressChat(prev => [
      ...prev,
      { sender: "YOU", type: "user", message: choice.text },
      { sender: "SYSTEM", type: "system", message: choice.msg }
    ]);

    const newStress = Math.max(0, Math.min(100, stressScore + choice.stress));
    const newProgress = Math.max(0, Math.min(100, projectProgress + choice.progress));
    setStressScore(newStress);
    setProjectProgress(newProgress);

    const nextIdx = stressQuestionIdx + 1;
    setStressQuestionIdx(nextIdx);

    if (nextIdx >= 2) {
      clearInterval(stressTimerRef.current);
      await endStressSim(newStress, newProgress);
    }
  };

  const endStressSim = async (finalStress, finalProgress) => {
    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "stress-evaluate",
          data: { stressScore: finalStress, projectProgress: finalProgress }
        })
      });
      const data = await res.json();
      if (data.success) {
        setStressDiagnostic({
          quotient: data.quotient,
          profile: data.profile,
          advice: data.advice
        });

        // Award Gamification Rewards
        const earnedXP = data.quotient * 2;
        setGamifyXP(prev => {
          const total = prev + earnedXP;
          if (total > 200) setGamifyLevel("Senior");
          else if (total > 100) setGamifyLevel("Junior");
          return total;
        });

        setGamifyBadges(prev => {
          if (!prev.includes(data.badge)) {
            return [...prev, data.badge];
          }
          return prev;
        });

        setStressSimState("completed");
        triggerToast(`Earned +${earnedXP} XP! Unlocked badge: ${data.badge}`);
      }
    } catch (e) {
      console.error(e);
      triggerToast("Diagnostics report error.");
    }
  };

  const resetStressSim = () => {
    setStressSimState("inactive");
    setStressChat([]);
  };

  // ==========================================
  // Virtual Interview Simulator (Oral voice)
  // ==========================================
  const startCamera = async () => {
    try {
      setWebcamError(false);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      mediaStreamRef.current = stream;
      setIsWebcamActive(true);
    } catch (err) {
      console.error(err);
      setWebcamError(true);
      setIsWebcamActive(false);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsWebcamActive(false);
  };

  // Sync webcam stream to video element when it mounts
  useEffect(() => {
    if (isWebcamActive && videoRef.current && mediaStreamRef.current) {
      videoRef.current.srcObject = mediaStreamRef.current;
    }
  }, [isWebcamActive]);

  const handleRefreshCamera = async () => {
    stopCamera();
    triggerToast("Recalibrating camera feed...");
    setTimeout(() => {
      startCamera();
    }, 500);
  };

  const startOralInterview = () => {
    const qList = careerInfo.interviewQuestions || [
      "Describe how you coordinate task pipelines.",
      "What is your debugging process?",
      "How do you deal with tight deadlines?"
    ];
    setInterviewQuestions(qList);
    setInterviewStep(1);
    setInterviewScores({ comms: 0, correct: 0, struct: 0, perfectness: 0 });
    startCamera();

    // Speak first question
    setTimeout(() => {
      speakNarrative(`Question 1. ${qList[0]}`);
    }, 800);
  };

  const handleInterviewNext = async () => {
    if (interviewAnswering) {
      // Stopped answering, advance step
      setInterviewAnswering(false);
      const nextIdx = interviewStep; // array is 0-indexed, step is 1-indexed
      if (nextIdx < interviewQuestions.length) {
        setInterviewStep(interviewStep + 1);
        speakNarrative(`Question ${interviewStep + 1}. ${interviewQuestions[nextIdx]}`);
      } else {
        // Run AI diagnostic evaluation call
        setIsEvaluating(true);
        stopCamera();
        try {
          const res = await fetch("/api/aura", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "interview-evaluate" })
          });
          const data = await res.json();
          if (data.success) {
            setInterviewScores(data.scores);
            setInterviewStep(7); // Completed state
            triggerToast("Holographic interview score compiled.");
          }
        } catch (e) {
          console.error(e);
        } finally {
          setIsEvaluating(false);
        }
      }
    } else {
      // Start recording oral response
      setInterviewAnswering(true);
    }
  };

  // Cleanup effects
  useEffect(() => {
    return () => {
      stopCamera();
      if (stressTimerRef.current) clearInterval(stressTimerRef.current);
    };
  }, []);

  // Compute tasks percentage completed (Career Skill Booster & Missing Skills)
  const careerTasksList = careerInfo.tasks || [];
  const completedCount = careerTasksList.filter(t => tasksCompleted[t.id]).length;
  const progressPct = careerTasksList.length > 0 ? Math.round((completedCount / careerTasksList.length) * 100) : 0;

  const handleToggleTask = (taskId) => {
    setTasksCompleted(prev => ({ ...prev, [taskId]: !prev[taskId] }));
    triggerToast("Readiness index re-computed.");
  };

  // Missing Skills tracker
  const missingCompletedCount = missingSkillsTasks.filter(t => masteredMissingTasks[t.id]).length;
  const missingProgressPct = missingSkillsTasks.length > 0 ? Math.round((missingCompletedCount / missingSkillsTasks.length) * 100) : 0;

  const handleToggleMissingTask = (taskId) => {
    setMasteredMissingTasks(prev => ({ ...prev, [taskId]: !prev[taskId] }));
    triggerToast("Missing skills calibration updated.");
  };

  // Ticketing helper for mixers
  const handleRegisterEvent = (eventId) => {
    setRegisteredEvents(prev => {
      const isReg = !prev[eventId];
      triggerToast(isReg ? "Ticket registered." : "Ticket canceled.");
      return { ...prev, [eventId]: isReg };
    });
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-50 text-slate-900">

      {/* Toast Notification Banner */}
      {toast.show && (
        <div id="toast-banner" className="toast-notification active">
          <i className="fa-solid fa-wand-magic-sparkles toast-icon"></i>
          <span className="toast-message">{toast.message}</span>
        </div>
      )}

      {/* ==========================================
           SCREEN 1: AUTH GATEWAY
           ========================================== */}
      {currentScreen === "auth" && (
        <div className="screen">
          <div className="auth-container glass-panel" style={{ maxWidth: "440px" }}>
            <div className="auth-logo">
              <i className="fa-solid fa-graduation-cap"></i>
              <h1 style={{ fontSize: "2rem", fontWeight: 800 }}>AuraCareer</h1>
            </div>
            <p className="auth-subtitle">AI-Driven Carrier Intelligence & Portfolio Platform</p>
            <form onSubmit={handleLogin}>
              <div className="auth-form-group">
                <label>Verification Email</label>
                <input type="email" className="input-field" defaultValue="vijay.kumar@university.edu" required />
              </div>
              <div className="auth-form-group">
                <label>Access Key</label>
                <input type="password" placeholder="••••••••" className="input-field" required defaultValue="password" />
              </div>
              <div className="auth-actions">
                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Calibrate Access <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
           SCREEN 2: QUESTIONNAIRE (ONBOARDING)
           ========================================== */}
      {currentScreen === "onboarding" && (
        <div className="screen">
          <div className="onboarding-container glass-panel" style={{ maxWidth: "640px" }}>
            <div className="onboarding-header">
              <h3 className="onboarding-steps-count">Profile Calibration: {onboardingStep} of 4</h3>
              <span className="onboarding-steps-count"><i className="fa-solid fa-compass"></i> Aura AI</span>
            </div>
            <div className="progress-bar-container" style={{ marginBottom: "24px" }}>
              <div className="progress-bar-fill" style={{ width: `${onboardingStep * 25}%` }}></div>
            </div>

            {/* Q1 & Q2: Name and Age */}
            {onboardingStep === 1 && (
              <div className="question-slide">
                <h4 className="question-title">Let's verify your identity parameters</h4>
                <p className="question-subtitle">Enter your details to configure your portfolio node.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "30px" }}>
                  <div className="auth-form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      className="input-field"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="auth-form-group">
                    <label>Age</label>
                    <input
                      type="number"
                      className="input-field"
                      value={age}
                      onChange={(e) => setAge(parseInt(e.target.value) || 22)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Q3: Highest Qualification */}
            {onboardingStep === 2 && (
              <div className="question-slide">
                <h4 className="question-title">What is your highest qualification?</h4>
                <p className="question-subtitle">Determines target market level alignment overlays.</p>
                <div className="options-grid" style={{ marginBottom: "30px" }}>
                  {["Diploma", "Bachelor's Degree", "Master's Degree", "PhD / Doctorate"].map(opt => (
                    <div
                      key={opt}
                      className={`option-card ${highestQual === opt ? "selected" : ""}`}
                      onClick={() => setHighestQual(opt)}
                    >
                      <div className="option-indicator"></div>
                      <span className="option-text">{opt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Q4: Role Type */}
            {onboardingStep === 3 && (
              <div className="question-slide">
                <h4 className="question-title">What is your current occupational status?</h4>
                <p className="question-subtitle">Branches the dashboard parameters and roadmap trackers.</p>
                <div className="options-grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "30px" }}>
                  <div
                    className={`option-card ${userType === "student" ? "selected" : ""}`}
                    onClick={() => setUserType("student")}
                    style={{ flexDirection: "column", alignItems: "center", padding: "30px" }}
                  >
                    <i className="fa-solid fa-graduation-cap" style={{ fontSize: "2rem", color: "var(--color-primary)", marginBottom: "12px" }}></i>
                    <span className="option-text" style={{ fontSize: "1.1rem" }}>Student</span>
                  </div>
                  <div
                    className={`option-card ${userType === "fresher" ? "selected" : ""}`}
                    onClick={() => setUserType("fresher")}
                    style={{ flexDirection: "column", alignItems: "center", padding: "30px" }}
                  >
                    <i className="fa-solid fa-briefcase" style={{ fontSize: "2rem", color: "var(--color-secondary)", marginBottom: "12px" }}></i>
                    <span className="option-text" style={{ fontSize: "1.1rem" }}>Fresher (looking for job)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 (Student Branch) */}
            {onboardingStep === 4 && userType === "student" && (
              <div className="question-slide">
                <h4 className="question-title">Configure Academic parameters</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "30px" }}>
                  <div className="auth-form-group">
                    <label>Current Qualification Course</label>
                    <input type="text" className="input-field" value={studentQual} onChange={(e) => setStudentQual(e.target.value)} />
                  </div>
                  <div className="auth-form-group">
                    <label>Academic Stream / Major</label>
                    <input type="text" className="input-field" value={studentStream} onChange={(e) => setStudentStream(e.target.value)} />
                  </div>
                  <div className="auth-form-group">
                    <label>Interested Target Career</label>
                    <select className="input-field" style={{ background: "#ffffff" }} value={studentInterest} onChange={(e) => setStudentInterest(e.target.value)}>
                      <option value="Site Reliability Engineer">Site Reliability Engineer</option>
                      <option value="Analytics Engineer">Analytics Engineer</option>
                      <option value="Developer Advocate">Developer Advocate</option>
                      <option value="Product Designer">Product Designer</option>
                      <option value="Software Engineer">Software Engineer</option>
                    </select>
                  </div>
                  <div className="auth-form-group">
                    <label>Skills you have already learnt</label>
                    <input type="text" className="input-field" placeholder="e.g. Python, Javascript, CSS" value={studentSkills} onChange={(e) => setStudentSkills(e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 (Fresher Branch) */}
            {onboardingStep === 4 && userType === "fresher" && (
              <div className="question-slide">
                <h4 className="question-title">Configure Career Search parameters</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "30px" }}>
                  <div className="auth-form-group">
                    <label>Completed Qualification Course</label>
                    <input type="text" className="input-field" value={fresherQual} onChange={(e) => setFresherQual(e.target.value)} />
                  </div>
                  <div className="auth-form-group">
                    <label>Completed Stream / Major</label>
                    <input type="text" className="input-field" value={fresherStream} onChange={(e) => setFresherStream(e.target.value)} />
                  </div>
                  <div className="auth-form-group">
                    <label>Target Job Sector</label>
                    <select className="input-field" style={{ background: "#ffffff" }} value={fresherSector} onChange={(e) => setFresherSector(e.target.value)}>
                      <option value="Technology">Technology Sector</option>
                      <option value="Design">Visual UX/UI Design Sector</option>
                      <option value="Business">Business Operations & Management Sector</option>
                    </select>
                  </div>
                  <div className="auth-form-group">
                    <label>Skills you have learnt</label>
                    <input type="text" className="input-field" value={fresherSkills} onChange={(e) => setFresherSkills(e.target.value)} />
                  </div>
                  <div className="auth-form-group">
                    <label>Upload Resume (PDF/Word)</label>
                    <div className="dragzone-uploader" onClick={() => document.getElementById("resume-file-input").click()}>
                      <input
                        type="file"
                        id="resume-file-input"
                        style={{ display: "none" }}
                        accept=".pdf,.docx,.doc"
                        onChange={handleFileChange}
                      />
                      <i className="fa-solid fa-cloud-arrow-up dragzone-icon"></i>
                      {isUploading ? (
                        <h4>Parsing document index...</h4>
                      ) : uploadedFile ? (
                        <h4 style={{ color: "var(--color-success)" }}>✅ Attached: {uploadedFile.name}</h4>
                      ) : (
                        <>
                          <h4>Drag & Drop your Resume here or Click to select</h4>
                          <span style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>Supports PDF, DOC, DOCX up to 10MB</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="onboarding-actions">
              <button className="btn-secondary" disabled={onboardingStep === 1} onClick={handleOnboardingBack}>
                <i className="fa-solid fa-arrow-left"></i> Back
              </button>
              <button className="btn-primary" onClick={handleOnboardingNext}>
                {onboardingStep === 4 ? "Map Target Portfolio" : "Continue"} <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
           SCREEN 3: Branched Dashboards Layout
           ========================================== */}
      {currentScreen === "dashboard" && (
        <div className="dashboard-screen">
          <aside className="sidebar">
            <div className="sidebar-logo">
              <i className="fa-solid fa-atom"></i>
              <span>AuraCareer</span>
            </div>

            {/* Sidebar Navigation */}
            <nav style={{ flex: 1 }}>
              <ul className="sidebar-menu">
                <li className={`sidebar-link ${activePanel === "overview" ? "active" : ""}`} onClick={() => setActivePanel("overview")}>
                  <i className="fa-solid fa-house-chimney"></i> <span>Overview & CFE</span>
                </li>

                {/* Student specific menu panels */}
                {userType === "student" && (
                  <>
                    <li className={`sidebar-link ${activePanel === "navigator" ? "active" : ""}`} onClick={() => setActivePanel("navigator")}>
                      <i className="fa-solid fa-route"></i> <span>Goal Navigator</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "booster" ? "active" : ""}`} onClick={() => setActivePanel("booster")}>
                      <i className="fa-solid fa-arrow-up-right-dots"></i> <span>Skill Booster</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "projecthub" ? "active" : ""}`} onClick={() => setActivePanel("projecthub")}>
                      <i className="fa-solid fa-lightbulb"></i> <span>Project Idea Hub</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "events" ? "active" : ""}`} onClick={() => setActivePanel("events")}>
                      <i className="fa-solid fa-calendar-days"></i> <span>Events Tracker</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "explorer" ? "active" : ""}`} onClick={() => setActivePanel("explorer")}>
                      <i className="fa-solid fa-chart-line"></i> <span>Scope Explorer</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "passionmap" ? "active" : ""}`} onClick={() => setActivePanel("passionmap")}>
                      <i className="fa-solid fa-shuffle"></i> <span>Passion Matcher</span>
                    </li>
                  </>
                )}

                {/* Fresher specific menu panels */}
                {userType === "fresher" && (
                  <>
                    <li className={`sidebar-link ${activePanel === "analyzer" ? "active" : ""}`} onClick={() => setActivePanel("analyzer")}>
                      <i className="fa-solid fa-receipt"></i> <span>Skill Analyzer</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "missingtracker" ? "active" : ""}`} onClick={() => setActivePanel("missingtracker")}>
                      <i className="fa-solid fa-list-check"></i> <span>Missing Tracker</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "interview" ? "active" : ""}`} onClick={() => setActivePanel("interview")}>
                      <i className="fa-solid fa-video"></i> <span>Oral Interview</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "resumecraft" ? "active" : ""}`} onClick={() => setActivePanel("resumecraft")}>
                      <i className="fa-solid fa-file-invoice"></i> <span>Resume Craft</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "recommender" ? "active" : ""}`} onClick={() => setActivePanel("recommender")}>
                      <i className="fa-solid fa-briefcase"></i> <span>Companies</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "visualizer" ? "active" : ""}`} onClick={() => setActivePanel("visualizer")}>
                      <i className="fa-solid fa-wallet"></i> <span>Salary Outlook</span>
                    </li>
                    <li className={`sidebar-link ${activePanel === "passionmap" ? "active" : ""}`} onClick={() => setActivePanel("passionmap")}>
                      <i className="fa-solid fa-shuffle"></i> <span>Passion Matcher</span>
                    </li>
                  </>
                )}

                {/* Shared panels */}
                <li className={`sidebar-link ${activePanel === "stress" ? "active" : ""}`} onClick={() => setActivePanel("stress")}>
                  <i className="fa-solid fa-gauge-high"></i> <span>{userType === "student" ? "Stress Practice" : "Pressure Sim"}</span>
                </li>
                <li className={`sidebar-link ${activePanel === "chatbot" ? "active" : ""}`} onClick={() => setActivePanel("chatbot")}>
                  <i className="fa-solid fa-comment-dots"></i> <span>Counselor Chat</span>
                </li>
              </ul>
            </nav>

            <div className="sidebar-footer">
              <div className="user-profile-badge">
                <div className="user-avatar" style={{ background: "var(--color-primary)" }}>{fullName.slice(0, 2).toUpperCase()}</div>
                <div className="user-info">
                  <span className="user-name">{fullName}</span>
                  <span className="user-status" style={{ textTransform: "capitalize" }}>
                    <i className="fa-solid fa-circle" style={{ color: "var(--color-success)", fontSize: "0.5rem" }}></i> {userType}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          <main className="main-content">

            {/* ==========================================
                 PANEL 1: OVERVIEW & CAREER FUSION ENGINE (CFE)
                 ========================================== */}
            {activePanel === "overview" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <div className="panel-title-row">
                    <div>
                      <h2 className="panel-title">System Overview & Career Fusion</h2>
                      <p className="panel-subtitle">Aligns your technical skillset matrices to high-demand industry opportunities.</p>
                    </div>
                    <button className="btn-secondary" onClick={resetOnboarding}><i className="fa-solid fa-rotate-left"></i> Re-Calibrate</button>
                  </div>
                </div>

                {/* XP HUD Panel */}
                <div className="gamify-hud-row">
                  <div>
                    <span className="level-badge">Level: {gamifyLevel}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "4px" }}>
                      <span>Calibrated XP points</span>
                      <span>{gamifyXP} / 300</span>
                    </div>
                    <div className="progress-bar-container" style={{ height: "8px", margin: 0 }}>
                      <div className="progress-bar-fill" style={{ width: `${(gamifyXP / 300) * 100}%`, background: "var(--color-primary)" }}></div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {gamifyBadges.map(badge => (
                      <span key={badge} className="badge-trophy"><i className="fa-solid fa-award"></i> {badge}</span>
                    ))}
                  </div>
                </div>

                <div className="fit-container" style={{ marginBottom: "32px" }}>
                  {/* Canvas Force Directed graph */}
                  <div className="glass-panel" style={{ padding: "16px", position: "relative" }}>
                    <h3 style={{ marginBottom: "12px" }}><i className="fa-solid fa-diagram-project"></i> Predictive Market Graph</h3>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Drag nodes to dynamically warp connections. Click role nodes to inspect metrics.</p>
                    <div className="canvas-container" style={{ height: "380px" }}>
                      <canvas ref={canvasRef}></canvas>
                    </div>
                  </div>

                  {/* Node details / Selected career */}
                  <div className="glass-panel" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <span className="node-details-type-tag niche" style={{ marginBottom: "10px", display: "inline-block" }}>Mapped Target Career</span>
                      <h3 style={{ fontSize: "1.6rem", marginBottom: "12px" }}>{selectedCareer}</h3>
                      <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "20px" }}>{careerInfo.description}</p>
                    </div>

                    <div style={{ borderTop: "1px solid var(--card-border)", paddingTop: "20px" }}>
                      <h4 style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--text-dim)", marginBottom: "12px" }}>Dynamic Skills Gap Analysis</h4>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                        <div>
                          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-success)", display: "block", marginBottom: "8px" }}>WHAT YOU HAVE ✅</span>
                          <ul style={{ listStyle: "none", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "6px" }}>
                            {careerInfo.gapAnalysis?.have.map(h => (
                              <li key={h}><i className="fa-solid fa-circle-check" style={{ color: "var(--color-success)", marginRight: "6px" }}></i> {h}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-danger)", display: "block", marginBottom: "8px" }}>WHAT YOU NEED ❌</span>
                          <ul style={{ listStyle: "none", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "6px" }}>
                            {careerInfo.gapAnalysis?.need.map(n => (
                              <li key={n}><i className="fa-solid fa-circle-xmark" style={{ color: "var(--color-danger)", marginRight: "6px" }}></i> {n}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 2 (STUDENT): GOAL-TO-CAREER NAVIGATOR
                 ========================================== */}
            {activePanel === "navigator" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Goal-to-Career Navigator</h2>
                  <p className="panel-subtitle">Detailed learning roadmap blueprint calibrated for {selectedCareer}.</p>
                </div>
                <div className="glass-panel" style={{ maxWidth: "800px" }}>
                  <h3>Learning Pathway Timeline</h3>
                  <div className="roadmap-timeline" style={{ paddingLeft: "32px", marginTop: "24px" }}>
                    <div className="roadmap-node completed">
                      <h4 className="roadmap-node-title">Phase 1: Fundamental Concepts Calibration</h4>
                      <p className="roadmap-node-desc">Focus on mastering coding logic structures, system inputs, and core specifications for {careerInfo.skills}.</p>
                    </div>
                    <div className="roadmap-node">
                      <h4 className="roadmap-node-title">Phase 2: Project Blueprint Implementations</h4>
                      <p className="roadmap-node-desc">Build portfolio assemblies listed in the Project Hub. Document setups and deploy code repositories publicly.</p>
                    </div>
                    <div className="roadmap-node">
                      <h4 className="roadmap-node-title">Phase 3: Certification Credentials Validation</h4>
                      <p className="roadmap-node-desc">Undergo mock assessments and test scenarios. Validate readiness index scoring above 85%.</p>
                    </div>
                    <div className="roadmap-node">
                      <h4 className="roadmap-node-title">Phase 4: Industry Handover & Career Mixer Sprints</h4>
                      <p className="roadmap-node-desc">Apply directly to Apex or Solaris cloud grids. Participate in hackathon events and mixers.</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 3 (STUDENT): CAREER SKILL BOOSTER
                 ========================================== */}
            {activePanel === "booster" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Career Skill Booster</h2>
                  <p className="panel-subtitle">Interactive assignments to master skills missing from your baseline index.</p>
                </div>

                <div className="glass-panel" style={{ maxWidth: "700px" }}>
                  <div className="tasks-panel-header">
                    <h3>Calibration Checklist: {selectedCareer}</h3>
                    <span className="tasks-progress-text">{progressPct}% Competence</span>
                  </div>
                  <div className="progress-bar-container" style={{ marginBottom: "20px" }}>
                    <div className="progress-bar-fill" style={{ width: `${progressPct}%`, background: "var(--color-success)" }}></div>
                  </div>

                  <div className="tasks-list">
                    {careerTasksList.map(task => (
                      <div
                        key={task.id}
                        className={`task-item ${tasksCompleted[task.id] ? "completed" : ""}`}
                        onClick={() => handleToggleTask(task.id)}
                      >
                        <div className="task-checkbox-wrapper">
                          {tasksCompleted[task.id] && <i className="fa-solid fa-check"></i>}
                        </div>
                        <div className="task-content">
                          <span className="task-badge">{task.badge}</span>
                          <span className="task-title">{task.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 4 (STUDENT): PROJECT IDEA HUB
                 ========================================== */}
            {activePanel === "projecthub" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Project Idea Hub</h2>
                  <p className="panel-subtitle">Explore portfolio build ideas mapped to {selectedCareer}.</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                  {(customProjectBlueprints || PROJECT_BLUEPRINTS[selectedCareer] || PROJECT_BLUEPRINTS["Software Engineer"]).map((proj, idx) => (
                    <div key={idx} className="glass-panel" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <span className="node-details-type-tag niche" style={{ marginBottom: "8px", display: "inline-block" }}>Project blueprint</span>
                        <h3 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>{proj.title}</h3>
                        <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "16px" }}>{proj.desc}</p>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--card-border)", paddingTop: "12px", fontSize: "0.8rem", color: "var(--text-dim)" }}>
                        <span>Difficulty: <strong>{proj.difficulty}</strong></span>
                        <span>Est Duration: <strong>{proj.duration}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 5 (STUDENT): EVENTS TRACKER
                 ========================================== */}
            {activePanel === "events" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Skill Events Tracker</h2>
                  <p className="panel-subtitle">Mixers, workshops, and hackathons mapped to {selectedCareer}.</p>
                </div>

                <div className="events-list-grid">
                  {EVENTS_DATA.filter(evt => evt.careers.includes(selectedCareer)).map(evt => {
                    const isRegistered = registeredEvents[evt.id];
                    return (
                      <div key={evt.id} className="glass-panel event-card">
                        <div className="event-card-header">
                          <span className={`event-type-badge ${evt.type}`}>{evt.type}</span>
                          <span className="event-date">{evt.date}</span>
                        </div>
                        <div className="event-card-body">
                          <h4 className="event-title">{evt.title}</h4>
                          <p className="event-desc">{evt.desc}</p>
                        </div>
                        <div className="event-card-footer">
                          <span className="event-attendees">{evt.attendees}</span>
                          <button
                            className={`event-action-btn ${isRegistered ? "btn-secondary" : "btn-primary"}`}
                            onClick={() => handleRegisterEvent(evt.id)}
                            style={{ padding: "6px 16px", fontSize: "0.8rem" }}
                          >
                            {isRegistered ? "Registered" : "Get Pass"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 6 (STUDENT): CAREER SCOPE EXPLORER
                 ========================================== */}
            {activePanel === "explorer" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Career Scope Explorer</h2>
                  <p className="panel-subtitle">Hiring index projections and salary structures calculated dynamically.</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "32px" }}>
                  <div className="glass-panel">
                    <h3>Projected Market Demand Indicator (2026-2030)</h3>
                    <div className="roadmap-scope-chart-container" style={{ marginTop: "24px" }}>
                      <svg className="chart-svg" viewBox="0 0 500 200" preserveAspectRatio="none">
                        <line className="chart-grid-line" x1="0" y1="50" x2="500" y2="50" />
                        <line className="chart-grid-line" x1="0" y1="100" x2="500" y2="100" />
                        <line className="chart-grid-line" x1="0" y1="150" x2="500" y2="150" />

                        {/* Scope bars */}
                        {careerInfo.scopeData?.map((val, idx) => (
                          <rect key={idx} className="chart-bar" x={40 + idx * 100} y={200 - val} width="24" height={val} />
                        ))}

                        <path
                          className="chart-line"
                          d={`M 52 ${200 - (careerInfo.scopeData?.[0] || 100)} 
                              L 152 ${200 - (careerInfo.scopeData?.[1] || 110)} 
                              L 252 ${200 - (careerInfo.scopeData?.[2] || 130)} 
                              L 352 ${200 - (careerInfo.scopeData?.[3] || 150)} 
                              L 452 ${200 - (careerInfo.scopeData?.[4] || 180)}`}
                        />

                        <text x="35" y="195" fill="var(--text-dim)" fontSize="10">2026</text>
                        <text x="135" y="195" fill="var(--text-dim)" fontSize="10">2027</text>
                        <text x="235" y="195" fill="var(--text-dim)" fontSize="10">2028</text>
                        <text x="335" y="195" fill="var(--text-dim)" fontSize="10">2029</text>
                        <text x="435" y="195" fill="var(--text-dim)" fontSize="10">2030</text>
                      </svg>
                    </div>
                  </div>

                  <div className="glass-panel" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3>Compensation Statistics</h3>
                      <div className="salary-figure-row">
                        <span className="salary-figure">{careerInfo.salary}</span>
                        <span className="salary-period">/ Year (Median)</span>
                      </div>
                      <div className="salary-breakdown-list">
                        <div className="salary-breakdown-item">
                          <span>Base Salary (Est)</span>
                          <strong>{careerInfo.salaryBreakdown?.base}</strong>
                        </div>
                        <div className="salary-breakdown-item">
                          <span>Stock Options (Equity)</span>
                          <strong>{careerInfo.salaryBreakdown?.equity}</strong>
                        </div>
                        <div className="salary-breakdown-item" style={{ borderBottom: "none" }}>
                          <span>Annual Performance Bonus</span>
                          <strong>{careerInfo.salaryBreakdown?.bonus}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 7 (FRESHER): CAREER SKILL ANALYZER
                 ========================================== */}
            {activePanel === "analyzer" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Career Skill Analyzer</h2>
                  <p className="panel-subtitle">Audits your resume to evaluate skills missing in your target job sector ({fresherSector}).</p>
                </div>

                {!resumeAnalyzerData ? (
                  <div className="glass-panel" style={{ padding: "40px", textAlign: "center" }}>
                    <i className="fa-solid fa-file-lines" style={{ fontSize: "3rem", color: "var(--color-primary)", marginBottom: "16px" }}></i>
                    <h3>Audit Pending</h3>
                    <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>Upload your resume during onboarding or calibration to analyze your credentials.</p>
                    <button className="btn-primary" onClick={resetOnboarding}>Re-Calibrate & Upload Resume <i className="fa-solid fa-cloud-arrow-up"></i></button>
                  </div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>

                    {/* Resume Info */}
                    <div className="glass-panel">
                      <h3 style={{ marginBottom: "16px" }}><i className="fa-solid fa-file-shield"></i> Extracted Parameters</h3>
                      <div className="salary-breakdown-list">
                        <div className="salary-breakdown-item">
                          <span>Candidate Name</span>
                          <strong>{resumeAnalyzerData.parsedResume?.fullName}</strong>
                        </div>
                        <div className="salary-breakdown-item">
                          <span>Verification Email</span>
                          <strong>{resumeAnalyzerData.parsedResume?.email}</strong>
                        </div>
                        <div className="salary-breakdown-item">
                          <span>Extracted Skills</span>
                          <strong>{resumeAnalyzerData.parsedResume?.skills}</strong>
                        </div>
                        <div className="salary-breakdown-item" style={{ borderBottom: "none" }}>
                          <span>Hackathons/Projects</span>
                          <strong>{resumeAnalyzerData.parsedResume?.projects}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Missing Gaps */}
                    <div className="glass-panel" style={{ borderLeft: "4px solid var(--color-danger)" }}>
                      <h3 style={{ marginBottom: "16px" }}><i className="fa-solid fa-triangle-exclamation" style={{ color: "var(--color-danger)" }}></i> Missing Skills Audited</h3>
                      <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "20px" }}>The NLP algorithm identifies missing competencies required for target jobs:</p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                        {resumeAnalyzerData.missingSkills?.map(sk => (
                          <span key={sk} className="node-details-type-tag traditional" style={{ background: "rgba(245, 158, 11, 0.08)" }}>{sk}</span>
                        ))}
                      </div>

                      <p style={{ fontSize: "0.8rem", color: "var(--text-dim)", marginTop: "24px" }}>Navigate to the <strong>Missing Tracker</strong> panel to complete tasks and master these skills.</p>
                    </div>

                  </div>
                )}
              </section>
            )}

            {/* ==========================================
                 PANEL 8 (FRESHER): MISSING SKILLS TRACKER
                 ========================================== */}
            {activePanel === "missingtracker" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Missing Skills Tracker</h2>
                  <p className="panel-subtitle">Complete easy tasks to master missing skills and update your resume.</p>
                </div>

                {missingSkillsTasks.length === 0 ? (
                  <div className="glass-panel" style={{ padding: "40px", textAlign: "center" }}>
                    <h3>No Gaps Analyzed</h3>
                    <p style={{ color: "var(--text-muted)" }}>Please upload a resume first to calibrate missing skills.</p>
                  </div>
                ) : (
                  <div className="glass-panel" style={{ maxWidth: "700px" }}>
                    <div className="tasks-panel-header">
                      <h3>Mastery Progress</h3>
                      <span className="tasks-progress-text">{missingProgressPct}% Mastered</span>
                    </div>
                    <div className="progress-bar-container" style={{ marginBottom: "20px" }}>
                      <div className="progress-bar-fill" style={{ width: `${missingProgressPct}%`, background: "var(--color-success)" }}></div>
                    </div>

                    <div className="tasks-list">
                      {missingSkillsTasks.map(task => (
                        <div
                          key={task.id}
                          className={`task-item ${masteredMissingTasks[task.id] ? "completed" : ""}`}
                          onClick={() => handleToggleMissingTask(task.id)}
                        >
                          <div className="task-checkbox-wrapper">
                            {masteredMissingTasks[task.id] && <i className="fa-solid fa-check"></i>}
                          </div>
                          <div className="task-content">
                            <span className="task-badge">{task.badge}</span>
                            <span className="task-title">{task.title}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ==========================================
                 PANEL 9 (FRESHER): VIRTUAL INTERVIEW SIMULATOR (webcam + voice)
                 ========================================== */}
            {activePanel === "interview" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Virtual Interview Simulator</h2>
                  <p className="panel-subtitle">Orally answer sector questions using camera feeds and text-to-speech voice narration.</p>
                </div>

                <div className="interview-container">
                  <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

                    {/* Webcam HUD feed */}
                    <div className="webcam-hud-wrapper">
                      {isWebcamActive && !webcamError ? (
                        <video ref={videoRef} id="interview-video" autoPlay playsInline muted></video>
                      ) : (
                        <div className="webcam-fallback">
                          <i className="fa-solid fa-video-slash"></i>
                          <h4>Camera Stream Offline</h4>
                          <p style={{ fontSize: "0.8rem", maxWidth: "280px" }}>Grant video permissions to run the visual HUD tracking diagnostic.</p>
                        </div>
                      )}

                      <div className="hud-layer">
                        <div className="hud-corner hud-top-left"></div>
                        <div className="hud-corner hud-top-right"></div>
                        <div className="hud-corner hud-bottom-left"></div>
                        <div className="hud-corner hud-bottom-right"></div>

                        <div className={`hud-status-badge ${interviewAnswering ? "recording" : ""}`}>
                          <div className="hud-status-dot"></div>
                          <span>{interviewAnswering ? "RECORDING ORAL SPEECH" : "HUD CALIBRATED"}</span>
                        </div>

                        <div className="hud-bottom-metrics">
                          <span>SPEECH VOLUME: -28dB</span>
                          <span>CAMERA RATIO: 16:9</span>
                          <span>STABILIZER: ACTIVE</span>
                        </div>
                      </div>
                    </div>

                    {/* Camera Control Action Buttons */}
                    <div style={{ display: "flex", gap: "12px" }}>
                      <button className="btn-secondary" onClick={handleRefreshCamera} disabled={!isWebcamActive}>
                        <i className="fa-solid fa-arrows-rotate"></i> Refresh Camera Stream
                      </button>
                      {isWebcamActive && (
                        <button className="btn-secondary" style={{ color: "var(--color-danger)", borderColor: "var(--color-danger)" }} onClick={stopCamera}>
                          <i className="fa-solid fa-power-off"></i> Terminate Lens
                        </button>
                      )}
                    </div>

                    {/* Speech naration card */}
                    <div className="glass-panel interview-dialog-box">
                      <div className="interviewer-msg-bubble">
                        <div className="interviewer-avatar"><i className="fa-solid fa-robot"></i></div>
                        <div>
                          <h4 style={{ marginBottom: "4px" }}>Evaluator Voice Bot</h4>
                          <p id="interview-question-text" className="interviewer-msg-text">
                            {interviewStep === 0 && "Initialize the oral interview to receive vocal questions."}
                            {interviewStep > 0 && interviewStep < 7 && `Question ${interviewStep} of 6: "${interviewQuestions[interviewStep - 1]}"`}
                            {interviewStep === 7 && "Linguistic oral assessment finished. Review your perfectness metrics."}
                          </p>
                        </div>
                      </div>

                      {interviewAnswering && (
                        <div className="recording-wave-container active" style={{ marginBottom: "16px" }}>
                          {[...Array(8)].map((_, i) => (
                            <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.15}s` }}></div>
                          ))}
                        </div>
                      )}

                      {interviewStep === 0 && (
                        <button className="btn-primary" onClick={startOralInterview}>Initialize Oral Simulator <i className="fa-solid fa-play"></i></button>
                      )}

                      {interviewStep > 0 && interviewStep < 7 && (
                        <button
                          className="btn-primary"
                          style={{ background: interviewAnswering ? "linear-gradient(135deg, var(--color-danger) 0%, var(--color-primary) 100%)" : "" }}
                          onClick={handleInterviewNext}
                        >
                          {interviewAnswering ? "Save Answer & Next" : "Capture Answer Orally"} <i className="fa-solid fa-microphone"></i>
                        </button>
                      )}

                      {interviewStep === 7 && (
                        <button className="btn-secondary" onClick={() => setInterviewStep(0)}><i className="fa-solid fa-rotate-left"></i> Start New Attempt</button>
                      )}
                    </div>

                  </div>

                  {/* Perfectness Score */}
                  <div className="glass-panel" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <h3 style={{ textAlign: "center", marginBottom: "16px" }}>Perfectness Index</h3>

                    <div className="perfectness-gauge-wrapper">
                      <svg className="perfectness-circle" style={{ width: "140px", height: "140px" }}>
                        <circle cx="70" cy="70" r="60" className="radial-progress-bg" style={{ strokeWidth: 8 }}></circle>
                        <circle
                          cx="70"
                          cy="70"
                          r="60"
                          className="radial-progress-fill"
                          style={{
                            strokeWidth: 8,
                            stroke: "url(#intGrad)",
                            strokeDasharray: 377,
                            strokeDashoffset: 377 - (377 * interviewScores.perfectness) / 100
                          }}
                        ></circle>
                        <defs>
                          <linearGradient id="intGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="var(--color-secondary)" />
                            <stop offset="100%" stopColor="var(--color-success)" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="perfectness-score-overlay">
                        <span className="perfectness-score-value">{interviewScores.perfectness}%</span>
                        <span className="perfectness-score-label">Score</span>
                      </div>
                    </div>

                    <div className="metrics-breakdown" style={{ marginTop: "24px" }}>
                      <div className="metric-row">
                        <div className="metric-label-group">
                          <i className="fa-solid fa-bullhorn"></i> <span>Communication Pacing</span>
                        </div>
                        <span className="metric-percentage-tag">{interviewScores.comms}%</span>
                      </div>
                      <div className="metric-row">
                        <div className="metric-label-group">
                          <i className="fa-solid fa-check-double"></i> <span>Keyword Accuracy</span>
                        </div>
                        <span className="metric-percentage-tag">{interviewScores.correct}%</span>
                      </div>
                      <div className="metric-row">
                        <div className="metric-label-group">
                          <i className="fa-solid fa-brain"></i> <span>Structural Clarity</span>
                        </div>
                        <span className="metric-percentage-tag">{interviewScores.struct}%</span>
                      </div>
                    </div>
                  </div>

                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 10 (FRESHER): RESUME CRAFT
                 ========================================== */}
            {activePanel === "resumecraft" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Resume Craft</h2>
                  <p className="panel-subtitle">Automatically formats a professional layout displaying your existing and mastered skills.</p>
                </div>

                <div className="glass-panel" style={{ maxWidth: "700px", margin: "0 auto" }}>
                  <div className="resume-sheet-preview">

                    {/* Header */}
                    <div style={{ textAlign: "center", marginBottom: "28px" }}>
                      <h2 style={{ margin: 0, fontSize: "1.8rem" }}>{fullName}</h2>
                      <p style={{ margin: "4px 0", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                        Age: {age} | Email: candidate@auraportal.org | Location: Verified Gateway
                      </p>
                    </div>

                    {/* Section: Qualification */}
                    <div className="resume-section-line">Education</div>
                    <div style={{ marginBottom: "20px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                        <span>{fresherQual} in {fresherStream}</span>
                        <span>2026</span>
                      </div>
                      <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Highest Academic Qualification Calibration</span>
                    </div>

                    {/* Section: Skills */}
                    <div className="resume-section-line">Skills & Competencies</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
                      {fresherSkills.split(",").map(sk => (
                        <span key={sk} style={{ border: "1px solid #cbd5e1", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem", background: "#f8fafc" }}>
                          {sk.trim()}
                        </span>
                      ))}
                      {/* Mastered missing skills */}
                      {missingSkillsTasks.filter(t => masteredMissingTasks[t.id]).map(task => (
                        <span key={task.id} style={{ border: "1px solid #10b981", color: "#047857", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem", background: "#ecfdf5", fontWeight: 600 }}>
                          ✓ {task.badge} (Mastered)
                        </span>
                      ))}
                    </div>

                    {/* Section: Projects */}
                    <div className="resume-section-line">Projects</div>
                    <div style={{ marginBottom: "12px" }}>
                      <strong>AI Career Intelligence Telemetry Gateway Portal</strong>
                      <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "4px" }}>
                        Deployed a NextJS full-stack architecture displaying predictive graph canvases and real-time stress incidents handler logs.
                      </p>
                    </div>

                  </div>

                  <div style={{ textAlign: "center", marginTop: "24px" }}>
                    <button className="btn-primary" onClick={() => triggerToast("Resume exported and attached to local gateway documents.")}>
                      <i className="fa-solid fa-file-pdf"></i> Export PDF Document
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 11 (FRESHER): COMPANY RECOMMENDER
                 ========================================== */}
            {activePanel === "recommender" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Company Recommender</h2>
                  <p className="panel-subtitle">Global matched company logs looking for SRE/Analytics credentials.</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "32px" }}>
                  <div className="company-grid-recommender">
                    {companiesList.map(comp => (
                      <div
                        key={comp.name}
                        className={`company-rec-card ${selectedCompany?.name === comp.name ? "selected" : ""}`}
                        style={{ border: selectedCompany?.name === comp.name ? "2px solid var(--color-primary)" : "" }}
                        onClick={() => setSelectedCompany(comp)}
                      >
                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                            <span className="company-rating-box"><i className="fa-solid fa-star"></i> {comp.rating}</span>
                            <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase" }}>{comp.sector}</span>
                          </div>
                          <h4 style={{ fontSize: "1.1rem", margin: "4px 0" }}>{comp.name}</h4>
                          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}><i className="fa-solid fa-location-dot"></i> {comp.location}</p>
                        </div>
                        <span style={{ fontSize: "0.85rem", color: "var(--color-primary)", fontWeight: 700, display: "block", marginTop: "12px" }}>
                          Open: {comp.title} <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </span>
                      </div>
                    ))}
                  </div>

                  {selectedCompany && (
                    <div className="glass-panel" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <span className="node-details-type-tag niche" style={{ marginBottom: "12px", display: "inline-block" }}>Selected Profile</span>
                        <h3 style={{ fontSize: "1.4rem" }}>{selectedCompany.name}</h3>
                        <div style={{ display: "flex", gap: "16px", margin: "8px 0 20px", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                          <span>Rating: <strong style={{ color: "#f59e0b" }}><i className="fa-solid fa-star"></i> {selectedCompany.rating}</strong></span>
                          <span>Location: <strong>{selectedCompany.location}</strong></span>
                        </div>
                        <p style={{ fontSize: "0.9rem", lineHeight: 1.5, color: "var(--text-muted)", marginBottom: "20px" }}>{selectedCompany.desc}</p>
                      </div>

                      <button className="btn-primary" style={{ justifyContent: "center" }} onClick={() => triggerToast(`Application tokens generated for ${selectedCompany.name}.`)}>
                        Apply Direct to Open Gate
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 12 (FRESHER): CAREER OUTLOOK VISUALIZER
                 ========================================== */}
            {activePanel === "visualizer" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Career Outlook Visualizer</h2>
                  <p className="panel-subtitle">Trajectory and minimum salary indexes mapped dynamically.</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "32px" }}>
                  <div className="glass-panel">
                    <h3>Sector Growth Projections</h3>
                    <div className="roadmap-scope-chart-container" style={{ marginTop: "24px" }}>
                      <svg className="chart-svg" viewBox="0 0 500 200" preserveAspectRatio="none">
                        <line className="chart-grid-line" x1="0" y1="50" x2="500" y2="50" />
                        <line className="chart-grid-line" x1="0" y1="100" x2="500" y2="100" />
                        <line className="chart-grid-line" x1="0" y1="150" x2="500" y2="150" />

                        {careerInfo.scopeData?.map((val, idx) => (
                          <rect key={idx} className="chart-bar" x={40 + idx * 100} y={200 - val} width="24" height={val} style={{ fill: "rgba(14, 165, 233, 0.15)", stroke: "var(--color-secondary)" }} />
                        ))}

                        <path
                          className="chart-line"
                          d={`M 52 ${200 - (careerInfo.scopeData?.[0] || 100)} 
                              L 152 ${200 - (careerInfo.scopeData?.[1] || 110)} 
                              L 252 ${200 - (careerInfo.scopeData?.[2] || 130)} 
                              L 352 ${200 - (careerInfo.scopeData?.[3] || 150)} 
                              L 452 ${200 - (careerInfo.scopeData?.[4] || 180)}`}
                          style={{ stroke: "var(--color-secondary)" }}
                        />

                        <text x="35" y="195" fill="var(--text-dim)" fontSize="10">2026</text>
                        <text x="135" y="195" fill="var(--text-dim)" fontSize="10">2027</text>
                        <text x="235" y="195" fill="var(--text-dim)" fontSize="10">2028</text>
                        <text x="335" y="195" fill="var(--text-dim)" fontSize="10">2029</text>
                        <text x="435" y="195" fill="var(--text-dim)" fontSize="10">2030</text>
                      </svg>
                    </div>
                  </div>

                  <div className="glass-panel" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3>Compensation Metrics</h3>
                      <div className="salary-figure-row">
                        {/* Math parsed salary */}
                        <span className="salary-figure">
                          ${Math.round(
                            (() => {
                              const parsed = parseInt(careerInfo.salary?.replace(/[^0-9]/g, "") || 112);
                              return (parsed < 1000 ? parsed * 1000 : parsed);
                            })()
                          ).toLocaleString()}
                        </span>
                        <span className="salary-period">/ Year</span>
                      </div>
                      <div className="salary-breakdown-list">
                        <div className="salary-breakdown-item">
                          <span>Base Salary Offered</span>
                          <strong>{careerInfo.salaryBreakdown?.base || "$96,000"}</strong>
                        </div>
                        <div className="salary-breakdown-item">
                          <span>Stock Options (Equity)</span>
                          <strong>{careerInfo.salaryBreakdown?.equity || "$10,000"}</strong>
                        </div>
                        <div className="salary-breakdown-item" style={{ borderBottom: "none" }}>
                          <span>Annual Performance Bonus</span>
                          <strong>{careerInfo.salaryBreakdown?.bonus || "$6,000"}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 14 (SHARED): PASSION MATCHER / ALIGNER
                 ========================================== */}
            {activePanel === "passionmap" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">Cross-Domain Career Alignment</h2>
                  <p className="panel-subtitle">Fuse technical skillsets with passion markets to map custom roles.</p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "32px" }}>
                  <div className="glass-panel" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <h3>Fusion Inputs</h3>
                    <div className="auth-form-group">
                      <label>Background Skillset</label>
                      <select className="input-field" style={{ backgroundColor: "var(--bg-darker)" }} value={passionBackground} onChange={(e) => setPassionBackground(e.target.value)}>
                        <option value="Coding & Scripting">Coding & Scripting (Python, JavaScript, SQL)</option>
                        <option value="Visual Design">Visual Design & Prototyping (Figma)</option>
                        <option value="Data Analysis">Data Analysis & Math Modeling</option>
                        <option value="Writing & Content">Technical Writing & Documentation</option>
                        <option value="Project Coordination">Project Coordination & Agile Management</option>
                      </select>
                    </div>
                    <div className="auth-form-group">
                      <label>Non-Traditional Passion Field</label>
                      <select className="input-field" style={{ backgroundColor: "var(--bg-darker)" }} value={passionDomain} onChange={(e) => setPassionDomain(e.target.value)}>
                        <option value="Motorsport">Motorsport (Formula 1 Racing)</option>
                        <option value="Agriculture">Agriculture & Smart Farming (AgriTech)</option>
                        <option value="Music">Music & Audio Systems</option>
                        <option value="Healthcare">Healthcare & BioTech Solutions</option>
                        <option value="Space">Space Systems & Rockets (AeroSpace)</option>
                      </select>
                    </div>
                    <button className="btn-primary" style={{ justifyContent: "center" }} onClick={triggerPassionAlignment}>Generate Fusion Pathway <i className="fa-solid fa-wand-magic-sparkles"></i></button>
                  </div>

                  {/* Results details */}
                  {!passionResult ? (
                    <div className="glass-panel" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px" }}>
                      <i className="fa-solid fa-shuffle" style={{ fontSize: "2rem", color: "var(--color-primary-glow)", marginBottom: "16px" }}></i>
                      <h4>Generate Career Fusion</h4>
                      <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "280px" }}>Select inputs to trigger custom API fusions roadmaps (e.g. Design + Space).</p>
                    </div>
                  ) : (
                    <div className="glass-panel" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", borderBottom: "1px solid var(--card-border)", paddingBottom: "16px" }}>
                        <div>
                          <span className="node-details-type-tag niche" style={{ marginBottom: "6px", display: "inline-block" }}>Fitted Fusion Role</span>
                          <h3 style={{ fontSize: "1.3rem" }}>{passionResult.role}</h3>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", display: "block" }}>GROWTH</span>
                          <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-success)" }}>{passionResult.growth}</span>
                        </div>
                      </div>

                      <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5 }}>{passionResult.desc}</p>

                      <div>
                        <h4 style={{ fontSize: "0.85rem", color: "var(--text-dim)", textTransform: "uppercase", marginBottom: "12px" }}>Fusion Gap Analysis</h4>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                          <div>
                            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-success)", display: "block", marginBottom: "8px" }}>WHAT YOU HAVE ✅</span>
                            <ul style={{ listStyle: "none", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "6px" }}>
                              {passionResult.gapAnalysis?.have.map(h => (
                                <li key={h}><i className="fa-solid fa-circle-check" style={{ color: "var(--color-success)", marginRight: "6px" }}></i> {h}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-danger)", display: "block", marginBottom: "8px" }}>WHAT YOU NEED ❌</span>
                            <ul style={{ listStyle: "none", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "6px" }}>
                              {passionResult.gapAnalysis?.need.map(n => (
                                <li key={n}><i className="fa-solid fa-circle-xmark" style={{ color: "var(--color-danger)", marginRight: "6px" }}></i> {n}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 style={{ fontSize: "0.8rem", color: "var(--text-dim)", textTransform: "uppercase", marginBottom: "12px" }}>Fusion Roadmap Timeline</h4>
                        <div className="roadmap-timeline" style={{ paddingLeft: "24px" }}>
                          {passionResult.roadmap?.map((step, idx) => (
                            <div key={idx} className="roadmap-node">
                              <h4 className="roadmap-node-title">{step.title}</h4>
                              <p className="roadmap-node-desc">{step.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* SVG chart */}
                      <div className="glass-panel" style={{ background: "var(--bg-darker)", padding: "12px" }}>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", display: "block", marginBottom: "8px" }}><i className="fa-solid fa-chart-line"></i> Fusion Sector Job Openings Trend</span>
                        <div style={{ height: "80px" }}>
                          <svg className="chart-svg" viewBox="0 0 500 100" preserveAspectRatio="none">
                            <line className="chart-grid-line" x1="0" y1="25" x2="500" y2="25" />
                            <line className="chart-grid-line" x1="0" y1="50" x2="500" y2="50" />
                            <line className="chart-grid-line" x1="0" y1="75" x2="500" y2="75" />

                            <path
                              className="chart-line"
                              d={`M 52 ${80 - ((passionResult.scope?.[0] - 40) / 200) * 60} 
                                  L 152 ${80 - ((passionResult.scope?.[1] - 40) / 200) * 60} 
                                  L 252 ${80 - ((passionResult.scope?.[2] - 40) / 200) * 60} 
                                  L 352 ${80 - ((passionResult.scope?.[3] - 40) / 200) * 60} 
                                  L 452 ${80 - ((passionResult.scope?.[4] - 40) / 200) * 60}`}
                              style={{ stroke: "var(--color-success)" }}
                            />

                            <text x="45" y="95" fill="var(--text-dim)" fontSize="8">2026</text>
                            <text x="245" y="95" fill="var(--text-dim)" fontSize="8">2028</text>
                            <text x="445" y="95" fill="var(--text-dim)" fontSize="8">2030</text>
                          </svg>
                        </div>
                      </div>

                      {/* Adopt Fusion Path Button */}
                      <button
                        className="btn-primary"
                        style={{
                          marginTop: "20px",
                          width: "100%",
                          justifyContent: "center",
                          background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                          boxShadow: "0 4px 15px rgba(99, 102, 241, 0.25)"
                        }}
                        onClick={handleAdoptFusionPathway}
                      >
                        <i className="fa-solid fa-arrows-to-dot"></i> Calibrate Workspace to Fusion Path
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* ==========================================
                 PANEL 13 (SHARED): STRESS MANAGING SIMULATOR
                 ========================================== */}
            {activePanel === "stress" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">{userType === "student" ? "Stress Management Simulator" : "AI Pressure Simulator"}</h2>
                  <p className="panel-subtitle">Train to negotiate scope limits, process emergency server crashes, and maintain boundaries.</p>
                </div>

                {stressSimState === "inactive" && (
                  <div className="glass-panel" style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center", padding: "40px" }}>
                    <i className="fa-solid fa-gauge-high" style={{ fontSize: "3rem", color: "var(--color-primary)", marginBottom: "20px", display: "block" }}></i>
                    <h3>Calibrate Pressure Environment</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "24px" }}>
                      AI maps real-world incidents matching your current specialist stack and initiates rapid manager requests with ticking countdown timers.
                    </p>
                    <button className="btn-primary" onClick={startStressSimulation}>Initialize Pressure Simulation <i className="fa-solid fa-bolt"></i></button>
                  </div>
                )}

                {stressSimState === "running" && (
                  <div className="glass-panel">
                    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "32px" }}>

                      {/* Left pings */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        <div className="glass-panel" style={{ background: "var(--bg-darker)", padding: "16px" }}>
                          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--color-secondary)" }}>ACTIVE INCIDENT INCIDENT</span>
                          <h3 style={{ fontSize: "1.1rem", marginTop: "4px" }}>Project: {userType === "student" ? "Portfolio Database Crash" : "Emergency Gateway Memory Leak"}</h3>
                        </div>

                        {/* Chat logs */}
                        <div className="glass-panel" style={{ minHeight: "220px", background: "var(--bg-darker)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "16px", borderColor: "var(--card-border-hover)" }}>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginBottom: "12px", borderBottom: "1px solid var(--card-border)" }}>
                            <i className="fa-solid fa-message"></i> Telemetry Pings Channel
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "180px", overflowY: "auto" }}>
                            {stressChat.map((msg, i) => (
                              <div key={i} className={`sim-chat-msg ${msg.type}`}>
                                <span className="sim-msg-sender">{msg.sender}</span>
                                <span>{msg.message}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Options */}
                        <div className="glass-panel" style={{ padding: "16px" }}>
                          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "block", marginBottom: "12px" }}>Choose Reaction Strategy:</span>
                          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            {getActiveStressStepData() ? (
                              getActiveStressStepData().choices.map((ch, idx) => (
                                <button key={idx} className="stress-opt-btn" onClick={() => handleStressChoice(ch)}>{ch.text}</button>
                              ))
                            ) : (
                              <span style={{ color: "var(--text-dim)", fontSize: "0.85rem" }}>Processing...</span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right stats */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "24px", justifyContent: "center", borderLeft: "1px solid rgba(15, 23, 42, 0.08)", paddingLeft: "24px" }}>
                        <div style={{ textAlign: "center" }}>
                          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Countdown Timer</span>
                          <div style={{ fontSize: "2.4rem", fontWeight: 800, color: "var(--color-danger)", marginTop: "6px" }}>
                            {Math.floor(stressTimerVal / 60)}:{(stressTimerVal % 60).toString().padStart(2, '0')}
                          </div>
                        </div>

                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "6px" }}>
                            <span>Personal Stress Level</span>
                            <span style={{ color: "var(--color-warning)", fontWeight: 700 }}>{stressScore}%</span>
                          </div>
                          <div className="progress-bar-container" style={{ height: "10px" }}>
                            <div className="progress-bar-fill" style={{ width: `${stressScore}%`, background: "linear-gradient(90deg, var(--color-success), var(--color-warning), var(--color-danger))" }}></div>
                          </div>
                        </div>

                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "6px" }}>
                            <span>Project Resolution Progress</span>
                            <span style={{ color: "var(--color-secondary)", fontWeight: 700 }}>{projectProgress}%</span>
                          </div>
                          <div className="progress-bar-container" style={{ height: "10px" }}>
                            <div className="progress-bar-fill" style={{ width: `${projectProgress}%`, background: "var(--color-secondary)" }}></div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {stressSimState === "completed" && (
                  <div className="glass-panel" style={{ maxWidth: "600px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "28px" }}>
                      <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(16,185,129,0.08)", border: "2px solid var(--color-success)", color: "var(--color-success)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", margin: "0 auto 16px" }}>
                        <i className="fa-solid fa-heart-pulse"></i>
                      </div>
                      <h3>Performance Report</h3>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
                      <div className="glass-panel" style={{ textAlign: "center" }}>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>Reaction Profile</span>
                        <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-secondary)" }}>{stressDiagnostic.profile}</span>
                      </div>
                      <div className="glass-panel" style={{ textAlign: "center" }}>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>Pressure Quotient</span>
                        <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-success)" }}>{stressDiagnostic.quotient}%</span>
                      </div>
                    </div>
                    <div className="glass-panel" style={{ borderLeft: "4px solid var(--color-primary)" }}>
                      <h4 style={{ marginBottom: "6px" }}><i className="fa-solid fa-circle-info"></i> AI Behavioral Recommendation</h4>
                      <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5 }}>{stressDiagnostic.advice}</p>
                    </div>
                    <div style={{ textAlign: "center", marginTop: "24px" }}>
                      <button className="btn-primary" onClick={resetStressSim}><i className="fa-solid fa-rotate-left"></i> Start New Incident</button>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ==========================================
                 PANEL 14 (SHARED): AI CHATBOT CONSOLE
                 ========================================== */}
            {activePanel === "chatbot" && (
              <section className="dashboard-panel">
                <div className="panel-header">
                  <h2 className="panel-title">AI Counselor Chat</h2>
                  <p className="panel-subtitle">Ask questions about career fusions, resume building, or interview strategy checklists.</p>
                </div>

                <div className="chatbot-container">
                  <div className="chat-log">
                    {chatbotLog.map((chat, idx) => (
                      <div key={idx} className={`chat-bubble ${chat.sender === "bot" ? "bot" : "user"}`}>
                        <div style={{ fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", marginBottom: "4px", opacity: 0.6 }}>
                          {chat.sender === "bot" ? "Aura AIbot" : "You"}
                        </div>
                        <span>{chat.text}</span>
                      </div>
                    ))}
                    {chatbotLoading && (
                      <div className="chat-bubble bot" style={{ display: "flex", gap: "6px" }}>
                        <i className="fa-solid fa-circle-notch fa-spin"></i>
                        <span>Thinking...</span>
                      </div>
                    )}
                  </div>

                  <div className="chat-input-row">
                    <input
                      type="text"
                      placeholder="Ask about fusions, resumes, or managing workplace stress..."
                      className="input-field"
                      value={chatbotInput}
                      onChange={(e) => setChatbotInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && triggerChatbotResponse()}
                    />
                    <button className="btn-primary" onClick={triggerChatbotResponse} disabled={chatbotLoading}>
                      Send <i className="fa-solid fa-paper-plane"></i>
                    </button>
                  </div>
                </div>
              </section>
            )}

          </main>
        </div>
      )}
    </main>
  );
}
