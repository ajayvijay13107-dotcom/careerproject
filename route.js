import { NextResponse } from "next/server";

// ==========================================================================
// 1. Career Calibration Database with Gap Analyses & Questions
// ==========================================================================
const CAREER_DATA = {
  "Site Reliability Engineer": {
    type: "niche",
    description: "Ensure infrastructure uptime, service reliability, and latency scaling. Combines software development with systems operation to build self-healing cloud resources.",
    demand: "Critical (9.6/10)",
    salary: "$148,000",
    salaryBreakdown: { base: "$122,000", equity: "$18,000", bonus: "$8,000" },
    skills: "Linux/CLI, Cloud (AWS), Python, Git",
    verdict: "Optimal Career Fit",
    verdictDesc: "Your combination of coding proficiency and problem-solving logic aligns directly with infrastructure automation demands. Infrastructure markets are currently facing a -25% talent deficit.",
    gapAnalysis: {
      have: ["Basic Programming", "Problem Solving & Logic", "Git Command Line", "Collaboration Fundamentals"],
      need: ["Linux/CLI Foundations", "Cloud Services (AWS EC2/S3)", "Infrastructure as Code (Terraform)", "Real-time Monitoring & Alerting (Prometheus/Slack)"]
    },
    tasks: [
      { id: "sre-t1", title: "Complete Linux CLI & Networking Shell Foundations", badge: "Technical" },
      { id: "sre-t2", title: "Deploy a three-tier web application on AWS using Terraform", badge: "Project" },
      { id: "sre-t3", title: "Write a Python script monitoring server CPU usage and pushing Slack alerts", badge: "Automation" },
      { id: "sre-t4", title: "Mock AWS Cloud Practitioner or equivalent certificate", badge: "Certification" },
      { id: "sre-t5", title: "Configure Nginx load balancing reverse proxy", badge: "Deployment" },
      { id: "sre-t6", title: "Set up Prometheus & Grafana dashboard metrics tracking", badge: "Monitoring" }
    ],
    scopeData: [110, 125, 148, 172, 195],
    interviewQuestions: [
      "Describe how you'd diagnose a sudden high latency spike in a distributed Kubernetes microservices cluster.",
      "What is the operational difference between SLA, SLO, and SLI indicators, and how do you monitor them?",
      "Explain a time when you wrote a script to automate a manual infrastructure chore. What was the outcome?",
      "How does a load balancer distribute traffic, and what is sticky session routing?",
      "What happens when you type google.com in a browser and hit enter, from a networking perspective?",
      "Describe a scenario where you had to negotiate a service deadline or manage severe system outage pressure."
    ]
  },
  "Analytics Engineer": {
    type: "niche",
    description: "Bridge the gap between data engineers who store raw logs and data analysts who build dashboards. Focuses on writing high-performance SQL models and managing data pipelines.",
    demand: "Excellent (9.2/10)",
    salary: "$134,000",
    salaryBreakdown: { base: "$110,000", equity: "$14,000", bonus: "$10,000" },
    skills: "SQL, Analytics, Python, Git",
    verdict: "Strong Career Fit",
    verdictDesc: "Your data analytical background matched with coding logic is perfect for pipeline orchestration. Companies are shifting from static BI to analytics modeling teams.",
    gapAnalysis: {
      have: ["Data Querying Fundamentals", "Creative Thinking", "Communication Core", "Spreadsheet Calculations"],
      need: ["Advanced Window Functions (CTE)", "dbt (data build tool) Pipelines", "Data Warehouse Operations (Snowflake)", "Git Version Control for Analytics"]
    },
    tasks: [
      { id: "ae-t1", title: "Master advanced window functions & recursive CTEs in PostgreSQL", badge: "Technical" },
      { id: "ae-t2", title: "Build and document a dbt (data build tool) transformation pipeline", badge: "Project" },
      { id: "ae-t3", title: "Configure database triggers and schedule cron tasks for ETL logic", badge: "Automation" },
      { id: "ae-t4", title: "Complete Snowflake Cloud Data Associate assessment", badge: "Certification" },
      { id: "ae-t5", title: "Design a Star Schema dimensional metrics database model", badge: "Data Modeling" },
      { id: "ae-t6", title: "Set up dbt testing validations for primary/foreign keys anomalies", badge: "Data Quality" }
    ],
    scopeData: [95, 112, 134, 155, 180],
    interviewQuestions: [
      "What is dbt and how does it help analysts apply software development practices like version control and testing?",
      "How would you optimize a large SQL query that is timing out during a daily pipeline refresh?",
      "Describe the structural differences between a Star Schema and Snowflake Schema database structure.",
      "What are slowly changing dimensions (SCD) and how do you implement Type 2 history logs in SQL?",
      "Explain the difference between clustered and non-clustered indexes in databases.",
      "How would you coordinate a data schema change between data engineering and business reporting teams?"
    ]
  },
  "Developer Advocate": {
    type: "niche",
    description: "Create content, code samples, and build strong relationship structures with developer communities. Explains technical products to the community while bringing code feedback back to engineering.",
    demand: "Very High (8.9/10)",
    salary: "$128,000",
    salaryBreakdown: { base: "$108,000", equity: "$10,000", bonus: "$10,000" },
    skills: "JavaScript, Python, Communication, Git",
    verdict: "Creative Career Fit",
    verdictDesc: "Your excellent soft communication skills paired with coding scripts unlocks the ideal profile for technical evangelism and documentation pipelines.",
    gapAnalysis: {
      have: ["Coding & Scripting", "Presentation & Pitching", "Social Sharing", "Collaboration & Teamwork"],
      need: ["Technical Writing & Layouts", "Public API Integrationblueprints", "Video Production / Speaking", "Open Source Contribution workflows"]
    },
    tasks: [
      { id: "da-t1", title: "Build a public open-source project repository with detailed README documentation", badge: "Technical" },
      { id: "da-t2", title: "Write a high-quality technical tutorial explaining API integrations", badge: "Content" },
      { id: "da-t3", title: "Record a 5-minute video tutorial detailing system architectures", badge: "Presentation" },
      { id: "da-t4", title: "Deliver a talk or coordinate a local developer workshop", badge: "Community" },
      { id: "da-t5", title: "Contribute documentation PRs to three open-source node frameworks", badge: "Open Source" },
      { id: "da-t6", title: "Design interactive code playgrounds using Stackblitz or CodeSandbox", badge: "Demos" }
    ],
    scopeData: [80, 98, 120, 138, 160],
    interviewQuestions: [
      "How would you measure the success of an API documentation site or a developer community forum?",
      "Explain a complex technical concept (like promises or containerization) in simple terms to a beginner.",
      "How do you handle negative feedback from the developer community regarding a breaking feature update?",
      "Draft a 2-minute elevator pitch for an open-source telemetry engine that simplifies container tracking.",
      "Describe how you coordinate content production schedules under tight product release deadlines.",
      "How do you gather community feedback and present it effectively to core software engineers?"
    ]
  },
  "Product Designer": {
    type: "niche",
    description: "Architect high-fidelity UI user flows, run usability testing, and align layout structures with company goals. Requires blending visual aesthetics with core human behavior insights.",
    demand: "Steady (8.7/10)",
    salary: "$116,000",
    salaryBreakdown: { base: "$96,000", equity: "$12,000", bonus: "$8,000" },
    skills: "Figma, Communication, Analytics",
    verdict: "Visual Fit Approved",
    verdictDesc: "Your creative thinking matched with layout skills makes you a strong candidate for product development teams.",
    gapAnalysis: {
      have: ["Aesthetic Layouts", "Creative Thinking", "Typography sense", "User Empathy"],
      need: ["Figma Design Tokens / Auto-layouts", "Usability Testing methodologies", "Interaction States prototyping", "HTML/CSS Handover specifications"]
    },
    tasks: [
      { id: "pd-t1", title: "Design a responsive mobile & desktop layout system in Figma", badge: "Technical" },
      { id: "pd-t2", title: "Conduct user testing interviews on a prototype with 5 users", badge: "Research" },
      { id: "pd-t3", title: "Build a comprehensive design system containing variables and spacing tokens", badge: "Project" },
      { id: "pd-t4", title: "Complete interaction design certifications from Interaction Design Foundation", badge: "Certification" },
      { id: "pd-t5", title: "Map out user journey wireframes for a complex check-out portal flow", badge: "UX Mapping" },
      { id: "pd-t6", title: "Create fluid micro-interaction animations for navigation nodes", badge: "UI Motion" }
    ],
    scopeData: [75, 90, 110, 128, 145],
    interviewQuestions: [
      "Walk us through a design decision you made that was challenged by engineering, and how you resolved it.",
      "Describe your process for conducting usability research before drafting high-fidelity UI mocks.",
      "What is the difference between UX wireframes, UI prototyping, and interactive design systems?",
      "How do you ensure accessibility guidelines (WCAG 2.1 AA) are satisfied in your color and font selections?",
      "How do you handle stakeholder pushback when they demand design revisions that damage user experience?",
      "Explain how you use platform usage metrics logs to iterate on product interface flows."
    ]
  },
  "Product Ops Specialist": {
    type: "niche",
    description: "Align internal tooling, gather analytics logs, and run operations between developer squads. Streamlines how products are shipped and analyzed.",
    demand: "Emerging (8.2/10)",
    salary: "$104,000",
    salaryBreakdown: { base: "$88,000", equity: "$8,000", bonus: "$8,000" },
    skills: "Agile, Communication, Analytics",
    verdict: "Operational Fit",
    verdictDesc: "Your coordination capabilities and teamwork qualities match perfectly with product pipeline support teams.",
    gapAnalysis: {
      have: ["Agile Foundations", "Collaboration & Teamwork", "Structured Planning", "Basic Spreadsheets"],
      need: ["Mixpanel / Amplitude Analytics logs", "Internal tool auditing", "Release management schedules", "Cross-squad bottleneck modeling"]
    },
    tasks: [
      { id: "po-t1", title: "Master advanced analytics dashboards using tools like Mixpanel or Amplitude", badge: "Technical" },
      { id: "po-t2", title: "Audit an internal software shipping workflow and build a feedback loop model", badge: "Project" },
      { id: "po-t3", title: "Draft a comprehensive project release template and roll it out to a squad", badge: "Process" },
      { id: "po-t4", title: "Obtain Scrum Master or Certified Product Owner credentials", badge: "Certification" },
      { id: "po-t5", title: "Design feedback logs parsing customer support tickets directly to Jira boards", badge: "Integration" },
      { id: "po-t6", title: "Map developmental bottlenecks using Kanban throughput graphs", badge: "Optimization" }
    ],
    scopeData: [60, 78, 96, 115, 135],
    interviewQuestions: [
      "How would you bridge communications between a technical engineering squad and a non-technical sales team?",
      "Describe a scenario where you analyzed product metrics and identified a bottleneck in customer onboarding.",
      "How do you prioritize feature requests from internal stakeholders who all claim their needs are high priority?",
      "What is the role of Product Operations, and how does it differ from traditional Product Management?",
      "How do you run post-mortem audits after critical system release crashes?",
      "Describe how you manage sprint velocity parameters during intense investment pushes."
    ]
  },
  "Software Engineer": {
    type: "traditional",
    description: "Build robust, testable application code. Generalist developer role focused on feature engineering, algorithms, and modular design.",
    demand: "Moderate (7.8/10)",
    salary: "$112,000",
    salaryBreakdown: { base: "$96,000", equity: "$10,000", bonus: "$6,000" },
    skills: "Coding & Scripting, Git, Problem Solving & Logic",
    verdict: "Standard Fit",
    verdictDesc: "A solid alignment with entry-level developer roles. Competition is highly saturated, so specializing in niche paths is recommended.",
    gapAnalysis: {
      have: ["Programming syntax", "Problem Solving Core", "Familiarity with Git", "Teamwork Basics"],
      need: ["Algorithms & Data Structures (Big O)", "Full-stack Framework Integration", "Unit testing practices (Jest)", "API integration guidelines"]
    },
    tasks: [
      { id: "se-t1", title: "Solve 50 algorithmic exercises focusing on array/string mappings", badge: "Practice" },
      { id: "se-t2", title: "Build and deploy a full-stack CRUD application with database linkages", badge: "Project" },
      { id: "se-t3", title: "Write comprehensive unit tests ensuring high test coverage", badge: "Quality" },
      { id: "se-t4", title: "Contribute to a public open-source project's issues backlog", badge: "Community" },
      { id: "se-t5", title: "Configure JWT authentication cookies and access tokens routing", badge: "Security" },
      { id: "se-t6", title: "Implement caching layers using Redis on frequently queried endpoints", badge: "Performance" }
    ],
    scopeData: [100, 105, 112, 118, 124],
    interviewQuestions: [
      "What are the pros and cons of using REST APIs versus GraphQL for a client-server connection?",
      "How do you ensure data persistence and prevent SQL injections in your backend databases?",
      "Explain the runtime and space complexity of sorting algorithms like Quicksort and Mergesort.",
      "What are the primary differences between relational (SQL) and non-relational (NoSQL) databases?",
      "Describe how you debug a server script that hangs indefinitely when dealing with nested asynchronous calls.",
      "How do you coordinate code reviews on Github to minimize branch conflict overhead?"
    ]
  }
};

// ==========================================================================
// 2. Cross-Domain Passion Alignment Database
// ==========================================================================
const PASSION_ALIGNMENT_DATA = {
  "Coding & Scripting": {
    "Motorsport": {
      role: "Race Telemetry Software Engineer",
      growth: "Very High (+26%)",
      desc: "Develop low-latency data pipelines that consume high-frequency sensor telemetry (CAN bus packets) from race vehicles. Write real-time processing scripts in Python and C++ to feed pitwall dash gauges and assist trackside engineers in optimizing race strategies.",
      gapAnalysis: {
        have: ["Core Coding", "Python/C++ Familiarity", "Basic Git Versioning"],
        need: ["Automotive CAN Protocol", "Low-latency Serialization", "High-velocity Ingestion (Redis/Kafka)", "Vehicle Dynamics Telemetry Concepts"]
      },
      roadmap: [
        { title: "Phase 1: Automotive Microcontrollers & OBD", desc: "Learn CAN packet definitions, low-latency serialization, and microcontroller layouts." },
        { title: "Phase 2: High-velocity Streaming (Kafka & Redis)", desc: "Build ingestion pipelines capable of managing thousands of vehicle logs per second." },
        { title: "Phase 3: F1 Simulators Integration", desc: "Create a telemetry interface plugin communicating with Assetto Corsa or rFactor APIs." }
      ],
      scope: [75, 100, 130, 165, 205],
      tasks: [
        { id: "fus-t1", title: "Study CAN Bus protocol frame structures and frame identifiers", badge: "CAN Bus" },
        { id: "fus-t2", title: "Build a Python script that parses raw byte streams from an OBD-II dongle simulator", badge: "Parsing" },
        { id: "fus-t3", title: "Set up a local Apache Kafka cluster and stream simulated vehicle telemetry logs at 100Hz", badge: "Streaming" },
        { id: "fus-t4", title: "Deploy a Redis cache storage ring caching vehicle coordinates and engine RPM pings", badge: "Caching" },
        { id: "fus-t5", title: "Develop an Assetto Corsa telemetry parsing plugin using Python hooks", badge: "Simulation" },
        { id: "fus-t6", title: "Configure trackside pitwall dash widgets displaying tyre temperature gradients", badge: "Visuals" }
      ],
      projects: [
        { title: "High-Frequency CAN Bus Telemetry Logger", desc: "Construct a low-latency C++ firmware stack for ESP32 logging vehicle engine parameters (RPM, gear, throttle) via CAN bus transceivers onto local flash buffer queues.", difficulty: "Hard", duration: "3 weeks" },
        { title: "Real-Time Pitwall Strategizer Engine", desc: "Build a Python dashboard utilizing Kafka streaming feeds, showing live tyre degradation forecasts and optimal pitstop windows based on lap-by-lap wear simulations.", difficulty: "Hard", duration: "4 weeks" }
      ],
      interviewQuestions: [
        "Explain how you would deserialize high-frequency CAN bus packet byte streams in real-time without blocking the processing thread.",
        "What protocols would you select to stream live vehicle telemetry parameters from a racing car to a pitwall server under variable signal conditions?",
        "Describe how you would configure a Kafka broker cluster to guarantee zero data loss for critical safety-critical brake telemetry packets.",
        "How do you model and predict vehicle tyre wear profiles using lap-by-lap temperature sensor data?",
        "What operations would you perform trackside to troubleshoot a sudden 500ms latency spike in the engine telemetry stream."
      ],
      companies: [
        { name: "Zephyr Automotive Networks", rating: 4.9, location: "Munich, Germany", sector: "Automotive / IoT", title: "Automotive Telemetry SRE", desc: "Guarantees uptime for real-time vehicular diagnostic cloud queues." },
        { name: "Williams Racing Telemetry", rating: 4.8, location: "Oxfordshire, UK", sector: "Motorsport", title: "Embedded Systems Developer", desc: "Maintains low-latency trackside telemetry pipelines and pitwall strategizer tools." },
        { name: "Apex Racing Software", rating: 4.7, location: "Indianapolis, USA", sector: "Motorsport / Analytics", title: "Junior Telemetry Engineer", desc: "Builds telemetry parsers and visualizations for racing team clients." }
      ]
    },
    "Agriculture": {
      role: "Precision AgriTech Software Developer",
      growth: "Excellent (+19%)",
      desc: "Write embedded firmware for IoT smart soil sensor grids, solar irrigation controllers, and GPS-guided autonomous drone systems. Manage low-power battery routines and radio network communication APIs.",
      gapAnalysis: {
        have: ["Basic Programming Logic", "Python Automation Skills", "Sensors Familiarity"],
        need: ["Embedded firmware (C++)", "Low-power radio (LoRaWAN)", "Actuator motor control logic", "Solar charging integration parameters"]
      },
      roadmap: [
        { title: "Phase 1: Embedded C++ & Sensor Interfacing", desc: "Master ESP32 boards, deep-sleep routines, and analog sensor calibration." },
        { title: "Phase 2: IoT Radio Stack (LoRaWAN & MQTT)", desc: "Configure long-range, low-power telemetry transmission over fields." },
        { title: "Phase 3: Solar Valve Automation API", desc: "Deploy valve actuators triggered by real-time soil moisture databases." }
      ],
      scope: [60, 78, 98, 120, 145]
    },
    "Music": {
      role: "DSP Audio Plugin Developer",
      growth: "Steady (+14%)",
      desc: "Code digital instrument plugins (VST/AU) and digital audio workspace modules. Write audio buffer processing filters, delay lines, and FFT wave transformations in C++ and the JUCE framework.",
      gapAnalysis: {
        have: ["Core Algorithms", "Basic Trigonometry Math", "C++ Basics"],
        need: ["Digital Signal Processing (DSP) theory", "JUCE Framework GUI structure", "Real-time audio thread constraints", "Frequency Fast Fourier Transforms (FFT)"]
      },
      roadmap: [
        { title: "Phase 1: Signal Processing Mathematics", desc: "Master audio sample rates, buffer arrays, sinusoids, and Nyquist limits." },
        { title: "Phase 2: C++ & JUCE Framework", desc: "Understand real-time audio threads and compile custom desktop plugins." },
        { title: "Phase 3: Custom Synthesizer VST", desc: "Design and export a functional dual-oscillator digital synthesizer plugin." }
      ],
      scope: [70, 85, 100, 118, 135]
    },
    "Healthcare": {
      role: "BioInformatics Pipeline Developer",
      growth: "Critical (+28%)",
      desc: "Build automated cloud pipelines that clean, process, and align high-throughput DNA sequencing telemetry. Code fast sequence alignment tools and query clinical variant database APIs.",
      gapAnalysis: {
        have: ["Python Scripting", "API requests fundamentals", "Data handling skills"],
        need: ["Genomics data formats (FASTA/VCF)", "Sequence alignment algorithms (Smith-Waterman)", "Workflow pipelines (Nextflow)", "AWS Batch scaling methods"]
      },
      roadmap: [
        { title: "Phase 1: Genomics Data Specs (FASTA/VCF)", desc: "Learn genome file structures, alignment algorithms, and Biopython." },
        { title: "Phase 2: Cloud Workflow Pipelines (Nextflow)", desc: "Configure pipeline scripts that scale variant queries on AWS Batch." },
        { title: "Phase 3: Genomic Variant API Integration", desc: "Build tools querying variant databases to identify therapeutic pathways." }
      ],
      scope: [90, 115, 145, 185, 230]
    },
    "Space": {
      role: "Satellite Avionics Firmware Engineer",
      growth: "Very High (+25%)",
      desc: "Write reliable, flight-certified C and C++ code for satellite flight control computers. Implement telemetry packing routines, attitude adjustment algorithms, and hardware watchdog scripts.",
      gapAnalysis: {
        have: ["Coding & Logic structures", "Hardware registers basics", "C++ Command Line"],
        need: ["Real-time Operating Systems (RTOS)", "Space bus communications (MIL-STD-1553)", "Watchdog clock systems", "Orbital attitude correction algorithms"]
      },
      roadmap: [
        { title: "Phase 1: Real-time Operating Systems (RTOS)", desc: "Master task priority scheduling, mutex locks, and flight parameters." },
        { title: "Phase 2: Aerospace Protocols (MIL-STD-1553)", desc: "Understand bus controller architectures and fault-tolerant space telemetry packets." },
        { title: "Phase 3: Flight Computer Simulator", desc: "Code an attitude control loop running on an RTOS simulator." }
      ],
      scope: [80, 105, 135, 170, 210]
    }
  },
  "Visual Design": {
    "Motorsport": {
      role: "F1 Aerodynamic Simulator UX Designer",
      growth: "Very High (+22%)",
      desc: "Architect visual interfaces for wind tunnel and CFD (Computational Fluid Dynamics) tools used by race designers. Focus on heat-map color schemes, aerodynamic curve charts, and visual telemetry layout configurations.",
      gapAnalysis: {
        have: ["Figma UI drafting", "Color palettes setup", "Visual hierarchy"],
        need: ["Aerodynamic coefficient curves", "CFD mesh heat-map models", "D3.js dynamic graph nodes", "High-G driver interface constraints"]
      },
      roadmap: [
        { title: "Phase 1: Aerodynamics Metrics & Curves", desc: "Understand drag coefficients, downforce loads, and wind tunnel plots." },
        { title: "Phase 2: Figma CFD Interface Mocks", desc: "Design layout concepts displaying vehicle mesh stress points and heat maps." },
        { title: "Phase 3: Interactive D3.js CFD Prototypes", desc: "Code interactive visualization widgets displaying fluid streams." }
      ],
      scope: [65, 85, 110, 138, 170]
    },
    "Space": {
      role: "Astronaut Console HUD UX Designer",
      growth: "Very High (+23%)",
      desc: "Architect control panel layouts for capsules and space habitats. Focus on oxygen status indicators, orbital trajectory maps, and dark-theme interfaces optimized for high-acceleration environments.",
      gapAnalysis: {
        have: ["Figma prototyping", "UI grid systems", "Icon design"],
        need: ["NASA zero-g console UI guidelines", "High-vibration text legibility standard", "Orbital trajectory calculations HUD", "Critical safety warning layout protocols"]
      },
      roadmap: [
        { title: "Phase 1: Zero-Gravity UI Constraints", desc: "Study NASA interface standards, high-g font sizes, and vibration layouts." },
        { title: "Phase 2: Trajectory HUD Vector Design", desc: "Design interfaces mapping orbital docking paths and oxygen bars." },
        { title: "Phase 3: Simulator Panel Handover Specs", desc: "Generate design sheets mapped to flight simulator configurations." }
      ],
      scope: [70, 92, 118, 148, 185]
    }
  },
  "Data Analysis": {
    "Motorsport": {
      role: "Race Strategy Analytics Specialist",
      growth: "Very High (+27%)",
      desc: "Analyze driver telemetry records and historic tyre wear metrics to forecast optimal pitstop windows. Write data modeling scripts using python, pandas, and machine learning models to simulate race strategies.",
      gapAnalysis: {
        have: ["Data Querying (SQL)", "Python Pandas basics", "Statistical Regression Models"],
        need: ["Tyre degradation curve forecasting", "Monte Carlo race simulations", "Track position loss modeling", "Weather API telemetry linkages"]
      },
      roadmap: [
        { title: "Phase 1: Tyre Degradation Math", desc: "Study tyre wear curves, asphalt temperatures, and lap timing metrics." },
        { title: "Phase 2: Strategy Simulators (Monte Carlo)", desc: "Build Python scripts simulating 10,000 race scenarios under safety car disruptions." },
        { title: "Phase 3: Live Race telemetry feeds", desc: "Deploy automated scripts that compare live tyre data with strategy databases." }
      ],
      scope: [85, 112, 142, 180, 225]
    }
  }
};

// ==========================================================================
// 3. Matched Company Database (Company Recommender)
// ==========================================================================
const MATCHED_COMPANIES_DATA = {
  "Site Reliability Engineer": [
    { name: "Apex Cloud Services", rating: 4.8, location: "San Francisco, USA", sector: "Infrastructure", title: "Junior SRE", desc: "Scales Kubernetes pipelines, builds Prometheus gauges, and automates server healing scripts." },
    { name: "Nordic Streaming systems", rating: 4.6, location: "Stockholm, Sweden", sector: "Media Tech", title: "DevOps Engineer", desc: "Monitors global CDN cache lags and deploys self-healing load balancers." },
    { name: "Zephyr Automotive Networks", rating: 4.9, location: "Munich, Germany", sector: "Automotive / IoT", title: "Automotive Telemetry SRE", desc: "Guarantees uptime for real-time vehicular diagnostic cloud queues." }
  ],
  "Analytics Engineer": [
    { name: "Metabase Analytics Group", rating: 4.7, location: "Austin, USA", sector: "Data Systems", title: "Associate Analytics Engineer", desc: "Writes clean dbt pipelines and schedules ETL tasks inside Snowflake warehouses." },
    { name: "Solaris Clean Energy", rating: 4.5, location: "Barcelona, Spain", sector: "Renewable Tech", title: "Data Platform Analyst", desc: "Transforms clean log telemetry from solar panel arrays using SQL models." }
  ],
  "Developer Advocate": [
    { name: "AuraDB Cloud Systems", rating: 4.9, location: "Remote, Global", sector: "Developer Tools", title: "Technical Evangelist", desc: "Drafts tutorials, records SDK setup videos, and coordinates technical workshops." },
    { name: "SuperTokens Dev Tools", rating: 4.7, location: "London, UK", sector: "Security Tech", title: "Developer Relations Advocate", desc: "Fosters open-source SDK contributions and writes OAuth tutorials." }
  ],
  "Product Designer": [
    { name: "Zenith SaaS Suite", rating: 4.6, location: "New York, USA", sector: "Enterprise UI", title: "UX Wireframe Designer", desc: "Iterates on interactive check-out flows and spacing design systems." },
    { name: "BioHealth Diagnostics", rating: 4.8, location: "Zurich, Switzerland", sector: "BioTech UI", title: "Surgical HUD Designer", desc: "Architects zero-error screen HUDs used in patient monitor displays." }
  ],
  "Product Ops Specialist": [
    { name: "Jira Agile Solutions", rating: 4.5, location: "Sydney, Australia", sector: "Productivity", title: "Operations Analyst", desc: "Maps release pipelines and audits developer scrum sprint logs." }
  ],
  "Software Engineer": [
    { name: "Stripe Payment Core", rating: 4.9, location: "San Francisco, USA", sector: "Fintech API", title: "Full-Stack Dev", desc: "Integrates secure payment APIs, writes unit tests, and manages REST controllers." },
    { name: "Helix Bioscience Portal", rating: 4.7, location: "Boston, USA", sector: "Genomics Software", title: "Python Backend Developer", desc: "Codes data parsing scripts linked to cloud sequencing clusters." }
  ]
};

// ==========================================================================
// 4. API Main Endpoint Router (POST)
// ==========================================================================
export async function POST(req) {
  try {
    const { action, data } = await req.json();

    // ----------------------------------------------------
    // Action: ONBOARD (Supports Student & Fresher pathways)
    // ----------------------------------------------------
    if (action === "onboard") {
      const { userType, highestQualification, stream, interestedCareer, sector, skills } = data;
      
      let target = "Software Engineer";
      
      if (userType === "student") {
        // Direct matching to interested career or qualification fallback
        target = interestedCareer || "Software Engineer";
      } else {
        // Fresher: map target career based on sector/skills
        if (sector === "Technology") {
          if (skills?.toLowerCase().includes("linux") || skills?.toLowerCase().includes("cloud")) {
            target = "Site Reliability Engineer";
          } else if (skills?.toLowerCase().includes("sql") || skills?.toLowerCase().includes("database")) {
            target = "Analytics Engineer";
          } else {
            target = "Software Engineer";
          }
        } else if (sector === "Design") {
          target = "Product Designer";
        } else if (sector === "Business" || sector === "Operations") {
          target = "Product Ops Specialist";
        } else {
          target = "Software Engineer";
        }
      }

      // Check key exact string match
      const matchingKey = Object.keys(CAREER_DATA).find(
        k => k.toLowerCase() === target.toLowerCase()
      ) || "Software Engineer";

      const info = CAREER_DATA[matchingKey];

      return NextResponse.json({
        success: true,
        selectedCareer: matchingKey,
        info
      });
    }

    // ----------------------------------------------------
    // Action: ANALYZE-RESUME (Mock NLP analysis)
    // ----------------------------------------------------
    if (action === "analyze-resume") {
      const { fileName, sector, skills } = data;
      
      // Determine missing skills and tracks based on sector
      let missingList = ["API Unit Testing (Jest)", "Database Indexing Constraints", "GraphQL Routing Rules"];
      let tasksList = [
        { id: "mis-t1", title: "Write a Jest unit test covering error-handler status routes", badge: "Jest" },
        { id: "mis-t2", title: "Configure SQL compound database indices for optimized column lookup", badge: "Indexing" },
        { id: "mis-t3", title: "Refactor a REST route into a GraphQL query schema template", badge: "GraphQL" },
        { id: "mis-t4", title: "Mock code deployment scripts inside a Github Actions workflow", badge: "CI/CD" },
        { id: "mis-t5", title: "Configure CORS access headers inside a NextJS router middleware", badge: "Security" }
      ];

      if (sector === "Technology") {
        missingList = ["Terraform Cloud State Management", "Linux Bash Automations", "Docker Networking Drivers", "Prometheus Metrics scrapers"];
        tasksList = [
          { id: "mis-t1", title: "Write a Bash script parsing server CPU alerts and piping logs", badge: "Bash" },
          { id: "mis-t2", title: "Deploy a local multi-container network link using Docker Compose", badge: "Docker" },
          { id: "mis-t3", title: "Declare AWS security group rules configurations in Terraform blocks", badge: "Terraform" },
          { id: "mis-t4", title: "Configure Prometheus logs scraping variables in yaml properties", badge: "Prometheus" },
          { id: "mis-t5", title: "Implement a Jenkins container build compilation pipeline script", badge: "CI/CD" }
        ];
      } else if (sector === "Design") {
        missingList = ["Heuristic Usability Testing Protocols", "Figma Design Token structures", "WCAG 2.1 AA Spacing standards"];
        tasksList = [
          { id: "mis-t1", title: "Draft a Figma component layout utilizing variables spacing tokens", badge: "Figma" },
          { id: "mis-t2", title: "Perform user interviews on a wireframe prototype with 3 testers", badge: "UX Testing" },
          { id: "mis-t3", title: "Audit contrast compliance color nodes using a WCAG checker extension", badge: "Accessibility" },
          { id: "mis-t4", title: "Document developer hand-off spacing guides for button component files", badge: "Developer Sync" },
          { id: "mis-t5", title: "Create a fluid hover-interaction overlay for navigation header tabs", badge: "Micro-UX" }
        ];
      }

      return NextResponse.json({
        success: true,
        missingSkills: missingList,
        tasks: tasksList,
        parsedResume: {
          fullName: data.name || "Aura Candidate",
          email: "candidate@auraportal.org",
          skills: skills || "Core Logic",
          projects: "Telemetry Simulator, Web Interface Portal",
          achievements: "Winner of Local Automation Hackathon"
        }
      });
    }

    // ----------------------------------------------------
    // Action: GET-COMPANIES (Company Recommender)
    // ----------------------------------------------------
    if (action === "get-companies") {
      const { career } = data;
      const list = MATCHED_COMPANIES_DATA[career] || MATCHED_COMPANIES_DATA["Software Engineer"];
      return NextResponse.json({ success: true, companies: list });
    }

    // ----------------------------------------------------
    // Action: CHATBOT (Career Counselor Console)
    // ----------------------------------------------------
    if (action === "chatbot") {
      const { message, career, userType } = data;
      
      const query = message.toLowerCase();
      let reply = "I am Aura's Career Counselor. Ask me about roadmap phases, interview prep strategies, resume crafting tips, or managing workplace pressure!";
      
      if (query.includes("roadmap") || query.includes("steps") || query.includes("learn")) {
        reply = `For your path as a ${career || "Software Generalist"}, focus on breaking down your study plan into three stages: First, master raw CLI basics. Second, build portfolio projects (like a racing sim dashboard or AWS EC2 automation). Lastly, earn certificates to prove your credentials. Check the 'Goal-to-Career Navigator' tab for custom timelines.`;
      } else if (query.includes("resume") || query.includes("cv") || query.includes("upload")) {
        reply = "When formatting your resume: place technical skills (languages and cloud tags) right at the top. List 2 detailed projects showing quantifiable impact (e.g. 'Reduced DB latency by 15% using compound indexes'). If you lack a skill, complete our interactive Missing Skills tracker and export the draft from the Resume Craft tab!";
      } else if (query.includes("interview") || query.includes("questions") || query.includes("camera")) {
        reply = `To master technical interviews: explain your logic structure before jumping into code details. For ${career || "your selected path"}, expect questions regarding scaling and pipeline bottlenecks. Practice orally using our Virtual Interview webcam HUD simulator to calibrate communication pacing!`;
      } else if (query.includes("stress") || query.includes("pressure") || query.includes("deadline")) {
        reply = "Workplace pressure is a core career factor. When deadlines get compressed, do not panic-switch tasks. Set up status alignments with your manager, propose cached mock strategies for demo stability, and enforce boundary definitions. Practice these responses in our Stress Simulator tab to earn Sprints XP!";
      } else if (query.includes("motorsport") || query.includes("racing") || query.includes("f1")) {
        reply = "Motorsport fusions are highly competitive! As a Telemetry Engineer, you write real-time Python/C++ pipelines to process high-frequency CAN sensor logs trackside. You need vehicle dynamics basics and streaming data architecture. See the 'Career Fusion Engine' tab for the detailed learning pathway.";
      } else if (query.includes("hello") || query.includes("hi")) {
        reply = `Hello! How can I assist you with your ${userType === "student" ? "studies and career planning" : "job search and interview prep"} roadmap today?`;
      }

      return NextResponse.json({ success: true, reply });
    }

    // ----------------------------------------------------
    // Action: STRESS-EVALUATE (AI Pressure simulator)
    // ----------------------------------------------------
    if (action === "stress-evaluate") {
      const { stressScore, projectProgress } = data;
      
      const quotient = Math.round(100 - (stressScore - 30) * 0.5);
      
      let profile = "Resilient Collaborator";
      let badge = "Calm Under Fire";
      let advice = "You successfully balanced scope creep with project stability. Suggestion: Maintain active communication boundaries with managers and protect staging test runs.";
      
      if (stressScore > 75) {
        profile = "Overloaded Responder";
        badge = "Panic Responder";
        advice = "Your stress level crossed critical boundaries. Enforcing timeline adjustments is necessary. Avoid taking on undocumented feature requests mid-incident.";
      } else if (projectProgress < 50) {
        profile = "Avoidant Regulator";
        badge = "Schedule Slipper";
        advice = "You minimized stress level successfully, but project milestones slipped. Try delegation and caching tactics to accelerate resolution pacing.";
      } else if (stressScore < 45 && projectProgress >= 70) {
        profile = "Zen Master Sprints Leader";
        badge = "Deadline Crusher";
        advice = "Superb stress tolerance! You resolved issues rapidly while maintaining strict scope guidelines. Ready for senior release sync duties.";
      }

      return NextResponse.json({
        success: true,
        quotient,
        profile,
        badge,
        advice
      });
    }

    // ----------------------------------------------------
    // Action: PASSION-ALIGN (Career Fusion Engine)
    // ----------------------------------------------------
    if (action === "passion-align") {
      const { skill, domain } = data;
      
      // Resolve fusion combinations
      let skillGroup = PASSION_ALIGNMENT_DATA[skill] || PASSION_ALIGNMENT_DATA["Coding & Scripting"];
      let fusion = { ...(skillGroup[domain] || null) };
      
      if (!fusion.role) {
        // Dynamic fallback builder
        fusion = {
          role: `${skill.split(" ")[0]} ${domain} Analyst`,
          growth: "Strong (+16%)",
          desc: `Integrate standard ${skill} workflows inside the expanding ${domain} industry sector. Focuses on system architecture and cross-functional operations.`,
          gapAnalysis: {
            have: [`Basic ${skill.split(" ")[0]} skills`, "Interest in " + domain],
            need: [`Specialized ${domain} tooling parameters`, "Industry compliance standards", "Field testing validations"]
          },
          roadmap: [
            { title: "Phase 1: Sector Foundations", desc: `Understand basic regulatory constraints and operational standards of ${domain}.` },
            { title: "Phase 2: Tooling Integrations", desc: `Implement core scripts and data management APIs tailored to ${domain}.` },
            { title: "Phase 3: Production Deployment", desc: `Launch a localized prototype system solving telemetry bottlenecks in ${domain}.` }
          ],
          scope: [60, 75, 95, 115, 140]
        };
      }

      // Ensure all required fields exist for dashboard adoption calibration
      if (!fusion.tasks) {
        fusion.tasks = [
          { id: "fus-t1", title: `Master core ${domain} operational standards and regulatory guidelines`, badge: "Foundations" },
          { id: "fus-t2", title: `Implement standard toolchains and libraries for ${skill.split(" ")[0]} integrations`, badge: "Toolchain" },
          { id: "fus-t3", title: `Develop a sandbox prototype linking ${skill.split(" ")[0]} code to ${domain} sensors`, badge: "Prototype" },
          { id: "fus-t4", title: `Configure databases/APIs mapping telemetry properties specific to ${domain}`, badge: "Data Integration" },
          { id: "fus-t5", title: `Conduct security and efficiency audits on the fusion system`, badge: "Auditing" },
          { id: "fus-t6", title: `Deploy a production-grade visualization panel tracking live ${domain} parameters`, badge: "Visualization" }
        ];
      }
      if (!fusion.projects) {
        fusion.projects = [
          { title: `${domain} Smart Telemetry Dashboard`, desc: `Construct a web-based dashboard displaying real-time parameters from ${domain} metrics using ${skill} practices.`, difficulty: "Medium", duration: "2 weeks" },
          { title: `Automated ${domain} Systems Controller`, desc: `Design a data pipeline and controller script scheduling tasks and logging diagnostics data for ${domain} environments.`, difficulty: "Hard", duration: "3 weeks" }
        ];
      }
      if (!fusion.interviewQuestions) {
        fusion.interviewQuestions = [
          `Explain how you would bridge standard ${skill} practices with the specialized requirements of the ${domain} industry.`,
          `Describe a challenge you expect when deploying a software pipeline in a real-world ${domain} operational environment.`,
          `How do you handle data anomalies or packet drops in high-velocity ${domain} telemetry systems?`,
          `Explain how you would optimize your ${skill.split(" ")[0]} codebase to minimize memory overhead in low-power ${domain} systems.`,
          `Describe your approach to testing and auditing critical software integrations before production release in ${domain}.`
        ];
      }
      if (!fusion.companies) {
        fusion.companies = [
          { name: `Aero${domain} Systems`, rating: 4.6, location: "Boston, USA", sector: domain, title: `${skill.split(" ")[0]} Analyst`, desc: `Builds software interfaces and analyzes telemetry data for modern ${domain} networks.` },
          { name: `${domain} Nexus Lab`, rating: 4.8, location: "Remote", sector: "R&D", title: `Systems Integrator`, desc: `Integrates smart data pipelines and IoT widgets for cutting-edge ${domain} operations.` }
        ];
      }

      return NextResponse.json({
        success: true,
        fusion
      });
    }

    // Default Error Fallback
    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });

  } catch (err) {
    console.error("API error", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
