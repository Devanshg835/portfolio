export const profile = {
  name: "Devansh Gupta",
  rolesLoop: [
    "Full Stack Developer",
    "AI / ML Engineer",
    "IoT & Robotics Builder",
    "Embedded Systems Tinkerer",
  ],
  tagline:
    "Building intelligent solutions with AI, React & embedded systems.",
  bio: "B.Tech Information Technology student at Inderprastha Engineering College (AKTU). I enjoy building modern web applications, AI-powered products, and IoT systems that solve real-world problems — turning ideas into working products with React, Firebase, Python, ESP32, Raspberry Pi, OpenCV and modern AI tools.",
  location: "Ghaziabad, Uttar Pradesh, India",
  education: {
    degree: "B.Tech — Information Technology",
    school: "Inderprastha Engineering College (AKTU)",
    years: "2024 – 2028",
  },
  email: "guptadevansh306@gmail.com",
  socials: {
    github: "https://github.com/Devanshg835",
    linkedin:
      "https://www.linkedin.com/in/devansh-gupta-275b6036a",
    instagram: "https://www.instagram.com/devansh_gupta0721",
  },
  resumeUrl: "/resume.pdf",
};

export const projects = [
  {
    id: "collegebuddy",
    featured: true,
    name: "CollegeBuddy",
    tag: "Flagship Project",
    description:
      "An AI-powered student platform that helps college students manage academics, assignments, resumes, career prep, AI mentoring, and campus activities — all in one place.",
    features: [
      "AI Mentor",
      "Resume Builder",
      "Result Analysis",
      "Recovery Planner",
      "Assignment Tracker",
      "Campus Pulse",
      "Virtual Sessions",
      "Google Login",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Firebase Auth", "Firestore", "JavaScript", "React Router"],
    live: "https://college-buddy-v2.vercel.app",
    github: "https://github.com/Devanshg835/CollegeBuddyV2",
    image: null,
  },
  {
    id: "cansat",
    featured: false,
    name: "CanSat Ground Control Station",
    tag: "Aerospace / Telemetry",
    description:
      "A real-time Ground Control Station dashboard built for monitoring CanSat telemetry — receives sensor data wirelessly and visualizes live mission telemetry.",
    features: ["Live Sensor Monitoring", "Telemetry Graphs", "RF Communication", "Flight Monitoring"],
    stack: ["React", "Vite", "JavaScript", "ESP32 AI Thinker", "Zigbee", "Serial Comm"],
    live: null,
    github: null,
    image: null,
  },
  {
    id: "virtualeye",
    featured: false,
    name: "Virtual Eye",
    tag: "Computer Vision",
    description:
      "AI-powered smart vision system for visually impaired people and intelligent security monitoring, built on Raspberry Pi and ESP32-CAM.",
    features: ["Face Detection", "Object Detection", "Obstacle Detection", "Voice Guidance", "Security Alerts"],
    stack: ["Python", "OpenCV", "YOLO", "TensorFlow", "ESP32-CAM", "Raspberry Pi", "Arduino"],
    live: null,
    github: null,
    image: null,
  },
  {
    id: "careerpath",
    featured: false,
    name: "Career Path Finder",
    tag: "Web Platform",
    description:
      "A web platform that helps Indian students choose the best career path based on their interests, education level, and goals.",
    features: [],
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://careerpathfinderipec.netlify.app",
    github: null,
    image: null,
  },
  {
    id: "dietai",
    featured: false,
    name: "AI Diet Recommendation System",
    tag: "AI / LLM",
    description:
      "An AI-based nutrition platform that generates personalized diet plans using large language models.",
    features: ["Personalized Diet", "AI Recommendations", "Interactive Interface"],
    stack: ["Python", "Flask", "LangChain", "Groq API", "Gemini API", "Tailwind CSS"],
    live: "https://bite-right-iota.vercel.app",
    github: null,
    image: null,
  },
  {
    id: "ecokart",
    featured: false,
    name: "EcoKart",
    tag: "In Progress",
    description:
      "Eco-friendly e-commerce platform promoting sustainable products — plants, biodegradable items, and environmentally friendly accessories.",
    features: [],
    stack: ["React", "Tailwind CSS"],
    live: null,
    github: null,
    image: null,
    status: "UI/UX Designed — Development In Progress",
  },
  {
    id: "smartdustbin",
    featured: false,
    name: "Smart Dustbin",
    tag: "IoT / Embedded",
    description:
      "Arduino-based automatic smart dustbin that detects wet and dry waste using moisture and ultrasonic sensors.",
    features: [],
    stack: ["Arduino Uno", "Servo Motor", "Ultrasonic Sensor", "Moisture Sensor", "Embedded C"],
    live: null,
    github: null,
    image: null,
  },
  {
    id: "smartshoes",
    featured: false,
    name: "Smart Charging Shoes",
    tag: "IoT / Wearable",
    description:
      "IoT-enabled smart shoes with wireless mobile charging capability and an intelligent lighting system.",
    features: [],
    stack: ["ESP8266", "Battery Module", "LED System", "Embedded Electronics"],
    live: null,
    github: null,
    image: null,
  },
];

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "Vite", "Tailwind CSS", "HTML5", "CSS3", "JavaScript (ES6+)", "React Router", "Responsive Design"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Python", "Flask", "REST APIs", "Firebase", "MongoDB", "MySQL"],
  },
  {
    category: "AI / ML",
    items: ["Python", "OpenCV", "TensorFlow", "YOLO", "LangChain", "Groq API", "Gemini API", "Prompt Engineering", "LLMs"],
  },
  {
    category: "IoT & Embedded",
    items: ["ESP32", "ESP8266", "Arduino Uno", "NodeMCU", "Raspberry Pi", "ESP32-CAM", "Embedded C", "Sensor Integration"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Arduino IDE", "Figma", "Vercel", "Netlify"],
  },
];

export const achievements = [
  "Hack2Skill Hackathon — Winner (CollegeBuddy)",
  "Built multiple AI and IoT products end-to-end",
  "Generative AI Certified",
  "IoT Network Specialist Certified",
  "Azure Analytics Services Certified",
  "Machine Learning Certification",
  "Data Analysis using Pandas — NPTEL",
];

export const timeline = [
  {
    year: "2024",
    title: "Started B.Tech IT",
    desc: "Began B.Tech in Information Technology at IPEC (AKTU), diving into full-stack dev and DSA.",
  },
  {
    year: "2025",
    title: "First Hardware Builds",
    desc: "Built Virtual Eye, Smart Dustbin and Smart Charging Shoes — first hands-on IoT + embedded projects.",
  },
  {
    year: "2026",
    title: "CollegeBuddy & Hackathons",
    desc: "Shipped CollegeBuddy, won Hack2Skill, and started competing in CanSat and ISRO-affiliated hackathons.",
  },
];

export const techStack = [
  "React", "Vite", "Tailwind CSS", "Node.js", "Python", "Firebase",
  "TensorFlow", "OpenCV", "Arduino", "ESP32", "Raspberry Pi", "Three.js",
];

export const certificates = [
  { name: "IoT-Network Specialist Certificate Programme", issuer: "Reliance Foundation Skilling Academy / Skill India / NSDC", date: "Sep 2025", image: "iot_network" },
  { name: "Generative AI Literacy", issuer: "FutureSkills Prime & NASSCOM IT-ITeS SSC", date: "Oct 2025", image: "genai_literacy" },
  { name: "Data Structures and Algorithms", issuer: "Infosys Springboard", date: "Nov 2025", image: "dsa_infosys" },
  { name: "Python Programming (OOP, File Handling)", issuer: "Kodacy", date: "Oct 2025", image: "python_kodacy" },
  { name: "Data Analytics with Python", issuer: "NPTEL — IIT Roorkee", date: "Apr 2026", image: "data_analytics_nptel" },
  { name: "Python Full Stack Internship", issuer: "EduSkills Academy", date: "Jun 2026", image: "python_fullstack" },
  { name: "Decoding JavaScript for the Real World", issuer: "AccioJob — IPEC Workshop", date: "Nov 2025", image: "acciojob_js" },
  { name: "Internal Hackathon — Smart India Hackathon 2025", issuer: "IPEC, Ghaziabad · Team Hawkeye", date: "Sep 2025", image: "sih_hackathon" },
  { name: "UP Trade Show — Ghaziabad Swadeshi Mela", issuer: "District Industry Promotion Centre, Ghaziabad", date: "Oct 2025", image: "up_trade_show" },
  { name: "HackMart 2025", issuer: "HWI IPEC Student Chapter & ThinkAI", date: "Nov 2025", image: "hackmart" },
  { name: "AeroVision Drone Workshop", issuer: "Inderprastha Engineering College", date: "Sep 2024", image: "aerovision_drone" },
  { name: "GUI Interface — Tkinter", issuer: "Vodafone Idea Foundation (VOIS) x Connecting Dreams", date: "Aug 2025", image: "gui_tkinter" },
  { name: "Data Analysis Using Pandas", issuer: "Vodafone Idea Foundation (VOIS) x Connecting Dreams", date: "Aug 2025", image: "data_pandas" },
];

export const gallery = [
  { caption: "Bharat Mandapam — I-Summit showcase", image: "museum_couple" },
  { caption: "Discussing Virtual Eye with visitors", image: "group_discussion" },
  { caption: "IPEC-TBI — Driving Innovation & Entrepreneurship", image: "ipec_tbi_group" },
  { caption: "Walking delegates through the project deck", image: "ipec_tbi_booklet" },
  { caption: "Team huddle at the innovation showcase", image: "table_group" },
  { caption: "Showcasing the project to the panel", image: "showcase_group" },
  { caption: "Hackathon evaluation — virtual session", image: "webex_meeting" },
  { caption: "India AI Impact Expo 2026 — IPEC stall", image: "expo_banner" },
  { caption: "Explaining the prototype to jury members", image: "ipec_tbi_redsaree" },
  { caption: "In conversation at the AI Impact Summit", image: "sikh_conversation" },
  { caption: "Russian Cultural Centre — Science & Innovation Day", image: "russia_center" },
];