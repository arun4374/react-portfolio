import {
  Activity,
  Box,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode,
  Flame,
  Gauge,
  GitBranch,
  HardHat,
  Layers,
  LucideIcon,
  Palette,
  Power,
  Server,
  Settings,
  ShieldCheck,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import type { PortfolioDomain } from "@/context/DomainContext";
import quickJson from "@/assets/quickJson.jpeg";
import signlang from "@/assets/signlan.png";
import studentManagement from "@/assets/studentmanagement.png";
import aiCareer from "@/assets/aicareer.png";
import arunkumarCv from "@/assets/Arunkumar_cv.pdf";
import arunkumarMechCv from "@/assets/Arunkumar S-MECH.pdf";

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  description: string;
  badge: string;
}

export interface ProjectItem {
  title: string;
  category?: string;
  description: string;
  image?: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  lock?: boolean;
  featured?: boolean;
  tags: string[];
}

export interface FocusArea {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: LucideIcon;
  skills: { name: string; icon: LucideIcon }[];
}

export interface DomainContent {
  label: string;
  shortLabel: string;
  roleTitle: string;
  pageTitle: string;
  resumeUrl: string;
  home: {
    availability: string;
    location: string;
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    bio: string;
    cardFilename: string;
    cardObjectName: string;
    codeLines: { key: string; value: string; highlight?: boolean }[];
    metrics: { value: string; label: string; accent?: boolean }[];
    marqueeStack: string[];
    featuredTitle: string;
    featuredSubtitle: string;
    focusEyebrow: string;
    focusTitle: string;
    focusSubtitle: string;
    focusAreas: FocusArea[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaSubtitle: string;
  };
  about: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitle: string;
    paragraphs: string[];
    snapshotRole: string;
    snapshotFocus: string;
    interestsTitle: string;
    interests: FocusArea[];
    timelineTitle: string;
    timeline: TimelineItem[];
    toolboxTitle: string;
    stackGroups: {
      label: string;
      items: { name: string; color: string }[];
    }[];
  };
  projects: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitle: string;
    categories: string[];
    items: ProjectItem[];
    emptyText: string;
  };
  skills: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitle: string;
    bannerEyebrow: string;
    bannerTitle: string;
    bannerSubtitle: string;
    categories: SkillCategory[];
  };
  contact: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitle: string;
    messagePlaceholder: string;
    availabilityTitle: string;
    availabilityHeading: string;
    availabilityBody: string;
  };
}

export const PORTFOLIO_DATA: Record<PortfolioDomain, DomainContent> = {
  it: {
    label: "Software Developer",
    shortLabel: "IT",
    roleTitle: "Full Stack Developer",
    pageTitle: "Arunkumar S | Full Stack Developer",
    resumeUrl: arunkumarCv,
    home: {
      availability: "Available for opportunities",
      location: "Tamil Nadu, India",
      eyebrow: "// Full Stack Software Developer",
      headlinePrefix: "Building practical web products as ",
      headlineHighlight: "Arunkumar",
      headlineSuffix: ".",
      bio: "I turn ideas into fast, maintainable applications using React, JavaScript, Java, MySQL, and GenAI APIs—focused on clean code, dependable backends, and intuitive user experiences.",
      cardFilename: "developer.config.ts",
      cardObjectName: "developer",
      codeLines: [
        { key: "name", value: '"Arunkumar S"' },
        { key: "role", value: '"Full Stack Developer"' },
        { key: "location", value: '"Cuddalore, IN"' },
        {
          key: "stack",
          value: '["React", "Java", "Python", "MySQL", "Docker"]',
        },
        { key: "exploring", value: '"GenAI & Cloud Systems"' },
        { key: "openToWork", value: "true", highlight: true },
      ],
      metrics: [
        { value: "9+", label: "Projects" },
        { value: "4", label: "Core Domains" },
        { value: "15+", label: "Technologies", accent: true },
      ],
      marqueeStack: [
        "React.js",
        "TypeScript",
        "JavaScript",
        "Java",
        "Spring Boot",
        "Python",
        "MySQL",
        "REST APIs",
        "Tailwind CSS",
        "Docker",
        "Git & GitHub",
      ],
      featuredTitle: "Featured Projects",
      featuredSubtitle: "Selected Work",
      focusEyebrow: "// Capabilities",
      focusTitle: "What I Focus On",
      focusSubtitle:
        "Combining frontend polish, solid backend engineering, and modern AI workflows to ship complete solutions.",
      focusAreas: [
        {
          icon: Code2,
          title: "Full Stack Development",
          description:
            "End-to-end web applications combining responsive React interfaces with reliable backend logic.",
        },
        {
          icon: Database,
          title: "API & Backend Systems",
          description:
            "Clean, secure REST APIs and relational database schemas designed for real-world usage.",
        },
        {
          icon: Cloud,
          title: "Cloud & DevOps",
          description:
            "Containerized workflows with Docker, Linux environments, and streamlined deployment setups.",
        },
        {
          icon: Brain,
          title: "AI Tools & Automation",
          description:
            "Integrating GenAI APIs and automation to simplify workflows and solve practical problems.",
        },
      ],
      ctaEyebrow: "// Let's Collaborate",
      ctaTitle: "Have a project or opportunity in mind?",
      ctaSubtitle:
        "I'm open to software development roles, collaborations, and interesting web or AI builds.",
    },
    about: {
      eyebrow: "// About Me",
      headlinePrefix: "Developer focused on ",
      headlineHighlight: "practical solutions",
      subtitle:
        "Turning ideas into maintainable, user-friendly web applications across the frontend, backend, and AI layers.",
      paragraphs: [
        "I'm Arunkumar S, a Full Stack Web Developer from Tamil Nadu, India. I have hands-on experience building real-world web applications using React.js, JavaScript, MySQL, and modern UI frameworks. I enjoy converting ideas into functional, user-friendly products.",
        "I have worked on projects like a Student Management System and an AI-based Career Assistant Platform, where I applied full stack development, REST APIs, and GenAI tools to improve efficiency and user engagement.",
        "I constantly explore new technologies and enjoy learning through building practical tools, extensions, and complete end-to-end systems.",
      ],
      snapshotRole: "Full Stack Web Developer",
      snapshotFocus: "React, Java, MySQL & GenAI",
      interestsTitle: "What I'm Interested In",
      interests: [
        {
          icon: Code2,
          title: "Full Stack Development",
          description:
            "Building complete web applications from clean frontend interfaces to reliable backend logic.",
        },
        {
          icon: Database,
          title: "API & Backend Systems",
          description:
            "Designing secure, well-structured REST APIs and normalized relational database schemas.",
        },
        {
          icon: Cloud,
          title: "Cloud & DevOps",
          description:
            "Exploring deployment workflows, Docker containers, and scalable cloud-based systems.",
        },
        {
          icon: Brain,
          title: "AI Tools & Automation",
          description:
            "Using GenAI APIs and smart automation to streamline workflows and solve real-world problems.",
        },
      ],
      toolboxTitle: "Tech Stack",
      timelineTitle: "Journey & Milestones",
      timeline: [
        {
          period: "Featured Project",
          title: "AI-Based Career Assistant Platform",
          organization: "GenAI & Web Development",
          description:
            "Built an AI-powered platform analyzing user skills to generate tailored career roadmaps and job recommendations.",
          badge: "GenAI",
        },
        {
          period: "Featured Project",
          title: "Student Management System",
          organization: "Full Stack Web Application",
          description:
            "Developed secure CRUD workflows for student records with automated report card delivery via WhatsApp (Twilio API).",
          badge: "Full Stack",
        },
        {
          period: "Developer Tool",
          title: "Quick JSON VS Code Extension",
          organization: "Published on VS Code Marketplace",
          description:
            "Created and shipped a lightweight extension for formatting, validating, and previewing JSON quickly inside VS Code.",
          badge: "Open Source",
        },
      ],
      stackGroups: [
        {
          label: "Languages",
          items: [
            {
              name: "Java",
              color:
                "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
            },
            {
              name: "Python",
              color:
                "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
            },
            {
              name: "JavaScript",
              color:
                "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
            },
          ],
        },
        {
          label: "Frontend",
          items: [
            {
              name: "React.js",
              color:
                "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
            },
            {
              name: "Tailwind CSS",
              color:
                "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
            },
            {
              name: "Bootstrap",
              color:
                "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
            },
          ],
        },
        {
          label: "Backend & Tools",
          items: [
            {
              name: "MySQL",
              color:
                "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
            },
            {
              name: "Docker",
              color:
                "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
            },
            {
              name: "Git & GitHub",
              color: "bg-foreground/10 text-foreground border-border",
            },
          ],
        },
      ],
    },
    projects: {
      eyebrow: "// Portfolio",
      headlinePrefix: "Selected ",
      headlineHighlight: "Projects",
      subtitle:
        "Real-world builds spanning full stack web apps, AI integrations, computer vision, and developer tooling.",
      categories: [
        "All",
        "Featured",
        "React",
        "SaaS",
        "AI",
        "Web Development",
        "Tooling",
      ],
      emptyText: "No projects match the selected filter.",
      items: [
        {
          title: "Student Management System",
          category: "Full Stack SaaS",
          description:
            "A full-stack web application to manage student records with secure CRUD operations and automated report card delivery via WhatsApp integration.",
          image: studentManagement,
          techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Twilio API"],
          githubUrl: "",
          liveUrl: "https://ucep.signlearnings.com/login/login_form.php",
          lock: true,
          featured: true,
          tags: ["Web Development", "SaaS"],
        },
        {
          title: "AI-Based Career Assistant Platform",
          category: "GenAI Platform",
          description:
            "An AI-powered web platform that analyzes user skills and provides personalized career suggestions, roadmaps, and job recommendations using GenAI APIs.",
          image: aiCareer,
          techStack: ["HTML", "CSS", "JavaScript", "GenAI APIs"],
          githubUrl: "",
          liveUrl: "https://nebulalearn.signlearnings.com/",
          lock: true,
          featured: true,
          tags: ["Web Development", "SaaS", "AI", "React"],
        },
        {
          title: "Sign Language Translator",
          category: "Computer Vision",
          description:
            "A computer vision–based system that translates hand gestures into text using real-time camera input for improved accessibility.",
          image: signlang,
          techStack: ["Python", "OpenCV", "Flask"],
          githubUrl: "https://github.com/arun4374/Sign-Language-Translator",
          liveUrl: "",
          lock: true,
          tags: ["AI", "Machine Learning"],
        },
        {
          title: "Quick JSON VS Code Extension",
          category: "Developer Tooling",
          description:
            "A lightweight VS Code extension that quickly formats, validates, and previews JSON data to improve developer productivity.",
          image: quickJson,
          techStack: ["JavaScript", "TypeScript", "VS Code API"],
          githubUrl: "https://github.com/arun4374/QuickJson",
          liveUrl:
            "https://marketplace.visualstudio.com/items?itemName=quickpicker.quickjson",
          lock: false,
          featured: true,
          tags: ["Tooling"],
        },
        {
          title: "AI Image Generator Chatbox",
          category: "AI Experiment",
          description:
            "A simple AI-powered image generation chat interface built with vanilla web technologies for experimenting with prompt-based image creation.",
          image:
            "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?w=600&h=400&fit=crop",
          techStack: ["HTML", "CSS", "JavaScript"],
          githubUrl: "",
          liveUrl: "",
          lock: true,
          tags: ["Web Development", "AI"],
        },
        {
          title: "YouTube Clone",
          category: "Frontend UI",
          description:
            "A responsive YouTube-inspired frontend clone featuring video layouts, navigation, and modern UI styling.",
          image:
            "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop",
          techStack: ["React", "CSS", "JavaScript"],
          githubUrl: "https://github.com/arun4374/youtube-clone",
          liveUrl: "https://arun4374.github.io/youtube-clone",
          lock: false,
          tags: ["Web Development"],
        },
        {
          title: "Gym Website",
          category: "Web Design",
          description:
            "A responsive gym website showcasing services, trainers, and membership plans with a clean and modern UI.",
          image:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
          techStack: ["HTML", "CSS", "JavaScript"],
          githubUrl: "https://github.com/arun4374/gymsite",
          liveUrl: "https://arun4374.github.io/gymsite",
          lock: false,
          tags: ["Web Development"],
        },
        {
          title: "Business Website (Clever Mind)",
          category: "Web Design",
          description:
            "A professional business website designed for showcasing company services, portfolio, and contact information.",
          image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
          techStack: ["HTML", "CSS", "JavaScript"],
          githubUrl: "https://github.com/arun4374/oursite",
          liveUrl: "https://clevermindbros.netlify.app/",
          lock: false,
          tags: ["Web Development"],
        },
        {
          title: "Weather Application",
          category: "API Integration",
          description:
            "A responsive weather dashboard that fetches and displays real-time weather data for any location using a third-party Weather API.",
          image:
            "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop",
          techStack: ["HTML", "CSS", "JavaScript", "Weather API"],
          githubUrl: "https://github.com/arun4374/weather-app",
          liveUrl: "https://weather-app-lake-psi-54.vercel.app/",
          lock: false,
          tags: ["Web Development"],
        },
      ],
    },
    skills: {
      eyebrow: "// Capabilities",
      headlinePrefix: "Technical ",
      headlineHighlight: "Skills",
      subtitle:
        "Technologies and tools across core areas that I use to build and ship real-world applications.",
      bannerEyebrow: "// Always Learning",
      bannerTitle: "See these skills in action",
      bannerSubtitle:
        "Explore my projects to see how these technologies come together in full stack web apps, AI platforms, and developer tools.",
      categories: [
        {
          title: "Programming Languages",
          description:
            "Core languages I use for problem solving and application logic.",
          icon: Terminal,
          skills: [
            { name: "Java", icon: Terminal },
            { name: "Python", icon: Code2 },
            { name: "JavaScript", icon: FileCode },
          ],
        },
        {
          title: "Frontend Development",
          description:
            "Building responsive, accessible, and modern user interfaces.",
          icon: Layers,
          skills: [
            { name: "HTML", icon: FileCode },
            { name: "CSS", icon: Palette },
            { name: "React.js", icon: Code2 },
            { name: "Tailwind CSS", icon: Palette },
            { name: "Bootstrap", icon: Box },
          ],
        },
        {
          title: "Backend & Database",
          description:
            "Designing APIs, server-side workflows, and data storage.",
          icon: Server,
          skills: [
            { name: "MySQL", icon: Database },
            { name: "REST APIs", icon: Cloud },
            { name: "Spring Boot", icon: Power },
          ],
        },
        {
          title: "Tools & Platforms",
          description:
            "Day-to-day tooling for version control, testing, and deployment.",
          icon: Wrench,
          skills: [
            { name: "Git & GitHub", icon: GitBranch },
            { name: "Docker", icon: Box },
            { name: "Postman", icon: Cloud },
            { name: "Linux", icon: Terminal },
          ],
        },
      ],
    },
    contact: {
      eyebrow: "// Contact",
      headlinePrefix: "Get in ",
      headlineHighlight: "Touch",
      subtitle:
        "Have a project in mind, a role to discuss, or just want to say hello? Drop me a message.",
      messagePlaceholder: "Tell me about your project or opportunity...",
      availabilityTitle: "Open to Opportunities",
      availabilityHeading: "Let's build something practical",
      availabilityBody:
        "Always interested in hearing about software development roles, freelance collaborations, and interesting web or AI projects.",
    },
  },

  power: {
    label: "Power Plant Engineer",
    shortLabel: "Power",
    roleTitle: "Power Plant Engineer (PGDC – NPTI)",
    pageTitle: "Arunkumar S | Power Plant Engineer",
    resumeUrl: arunkumarMechCv,
    home: {
      availability: "PGDC in Power Plant Engineering • NPTI",
      location: "Neyveli / Cuddalore, TN",
      eyebrow: "// Mechanical & Power Plant Engineering",
      headlinePrefix: "Building core power & mechanical expertise as ",
      headlineHighlight: "Arunkumar",
      headlineSuffix: ".",
      bio: "B.E. Mechanical Engineering graduate (74.7%, Anna University) pursuing PGDC in Power Plant Engineering at NPTI SR, Neyveli. Experienced in NLC India Limited TPS-II (LHS Division), SAP procurement, CAD/CAE design, and thermal plant operations.",
      cardFilename: "engineer.profile.yaml",
      cardObjectName: "engineer",
      codeLines: [
        { key: "name", value: '"Arunkumar S"' },
        { key: "degree", value: '"B.E. Mechanical (2025, 74.7%)"' },
        { key: "pursuing", value: '"PGDC Power Plant • NPTI (2027)"' },
        {
          key: "experience",
          value: '"NLC India Ltd • TPS-II (6 mo)"',
        },
        { key: "cadTools", value: '["AutoCAD", "CATIA", "SolidWorks"]' },
        { key: "openToWork", value: "true", highlight: true },
      ],
      metrics: [
        { value: "2027", label: "PGDC • NPTI" },
        { value: "74.7%", label: "B.E. Mech" },
        { value: "2× 1st", label: "Symposium Wins", accent: true },
      ],
      marqueeStack: [
        "NPTI Neyveli (PGDC)",
        "NLC India Ltd (TPS-II)",
        "Lignite & Fuel Handling",
        "SAP (Industrial ERP)",
        "AutoCAD",
        "CATIA V5",
        "SolidWorks",
        "Creo",
        "ANSYS",
        "Arduino Uno",
        "Java & Python",
        "Thermal Operations",
        "Plant Maintenance",
      ],
      featuredTitle: "Experience, Projects & Achievements",
      featuredSubtitle: "Engineering Highlights",
      focusEyebrow: "// Areas of Interest",
      focusTitle: "Engineering Focus Areas",
      focusSubtitle:
        "Combining mechanical engineering fundamentals, NLC TPS-II exposure, and CAD/CAE design skills for safe and efficient plant operations.",
      focusAreas: [
        {
          icon: Flame,
          title: "Thermal Plant Operations",
          description:
            "Pursuing PGDC at NPTI SR, Neyveli with practical exposure to lignite & fuel handling at NLC India Ltd (TPS-II).",
        },
        {
          icon: Settings,
          title: "Mechanical Design & CAD",
          description:
            "Certified in AutoCAD, CATIA V5, SolidWorks, Creo, and ANSYS — 1st place winner in CAD Craft (Resilience ’24).",
        },
        {
          icon: Wrench,
          title: "Plant Maintenance & Reliability",
          description:
            "Focused on safe maintenance practices, equipment inspection, workshop workflows, and long-term asset reliability.",
        },
        {
          icon: Gauge,
          title: "Process Monitoring & Optimization",
          description:
            "Applying SAP ERP workflows, DoE/RSM statistical modeling, and Python/Java tools to optimize engineering processes.",
        },
      ],
      ctaEyebrow: "// Let's Connect",
      ctaTitle: "Looking for a dedicated mechanical & power plant engineer?",
      ctaSubtitle:
        "Open to power sector, thermal plant operations, mechanical design, maintenance, and GET opportunities.",
    },
    about: {
      eyebrow: "// Engineering Profile",
      headlinePrefix: "Mechanical & ",
      headlineHighlight: "Power Plant Engineer",
      subtitle:
        "B.E. Mechanical Engineering (University College of Engineering, Panruti) • Pursuing PGDC in Power Plant Engineering at NPTI SR, Neyveli.",
      paragraphs: [
        "I'm Arunkumar S, a Mechanical Engineering graduate (2025, 74.7%) from University College of Engineering, Panruti (Anna University), currently pursuing the Post Graduate Diploma Course (PGDC) in Power Plant Engineering at National Power Training Institute (NPTI) SR, Neyveli (Ministry of Power).",
        "I completed a 6-month Apprentice Trainee tenure at NLC India Limited (LHS Division, TPS-II), gaining hands-on exposure to lignite and fuel handling operations in a thermal power plant alongside SAP-based procurement, oil/material purchase processes, case opening, and CMR-related activities.",
        "I am certified in AutoCAD, CATIA V5, SolidWorks, Creo, and ANSYS, and won 1st Place in both CAD Craft and Paper Presentation at Resilience ’24 (UCE Villupuram). Alongside core engineering, I also build software tools using Java and Python.",
      ],
      snapshotRole: "B.E. Mechanical • PGDC (NPTI)",
      snapshotFocus: "Thermal Power, CAD/CAE & Maintenance",
      interestsTitle: "Areas of Interest",
      interests: [
        {
          icon: Flame,
          title: "Thermal Power Operations",
          description:
            "Thermal power plant operations, fuel handling, and performance optimization.",
        },
        {
          icon: Settings,
          title: "Mechanical Design & CAD",
          description:
            "3D modeling, drafting, and simulation using AutoCAD, CATIA V5, SolidWorks, Creo & ANSYS.",
        },
        {
          icon: Wrench,
          title: "Plant Maintenance & Reliability",
          description:
            "Inspection, workshop maintenance, preventive planning, and safe plant execution.",
        },
        {
          icon: Activity,
          title: "Manufacturing & Optimization",
          description:
            "Powder metallurgy, EDM machining studies, DoE/RSM modeling, and process monitoring.",
        },
      ],
      toolboxTitle: "Technical & Software Tools",
      timelineTitle: "Education, Experience & Achievements",
      timeline: [
        {
          period: "Pursuing • 2027",
          title: "PGDC in Power Plant Engineering",
          organization: "National Power Training Institute (NPTI) SR, Neyveli • Ministry of Power",
          description:
            "Post Graduate Diploma Course focused on thermal power plant systems, operations, maintenance, and safety.",
          badge: "Education",
        },
        {
          period: "6 Months",
          title: "Apprentice Trainee — LHS Division, TPS-II",
          organization: "NLC India Limited",
          description:
            "Practical exposure to lignite and fuel handling operations in a thermal power plant, plus SAP-based procurement (oil/material purchase, case opening, and CMR activities).",
          badge: "Experience",
        },
        {
          period: "2025 • 74.7%",
          title: "B.E. in Mechanical Engineering",
          organization: "University College of Engineering, Panruti • Anna University",
          description:
            "UG Project: Experimental Investigation on Electro Discharge Machining of WS₂/Cu Composites using powder metallurgy, DoE, and Response Surface Methodology.",
          badge: "Education",
        },
        {
          period: "2024",
          title: "1st Place — CAD Craft & Paper Presentation",
          organization: "Resilience ’24 Symposium • UCE Villupuram",
          description:
            "Awarded first place in both CAD Craft and Paper Presentation events at the college symposium.",
          badge: "Achievement",
        },
        {
          period: "2 Weeks",
          title: "Industrial Internship",
          organization: "Bus Depot",
          description:
            "Hands-on exposure to vehicle maintenance, inspection routines, and workshop activities.",
          badge: "Internship",
        },
        {
          period: "2019 (83%) • 2017 (77.4%)",
          title: "HSC & SSLC (State Board)",
          organization: "GBHSS Perperiyankuppam • GHS Meliruppu",
          description:
            "Completed Higher Secondary (83%) in 2019 and SSLC (77.4%) in 2017.",
          badge: "Schooling",
        },
      ],
      stackGroups: [
        {
          label: "CAD / CAE (Certified)",
          items: [
            {
              name: "AutoCAD",
              color:
                "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
            },
            {
              name: "CATIA V5",
              color:
                "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20",
            },
            {
              name: "SolidWorks",
              color:
                "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
            },
            {
              name: "Creo",
              color:
                "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
            },
            {
              name: "ANSYS",
              color:
                "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20",
            },
          ],
        },
        {
          label: "Industrial & Hardware",
          items: [
            {
              name: "SAP (Industrial ERP)",
              color:
                "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
            },
            {
              name: "Arduino Uno",
              color:
                "bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/20",
            },
          ],
        },
        {
          label: "Programming & Office",
          items: [
            {
              name: "Java",
              color:
                "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20",
            },
            {
              name: "Python",
              color:
                "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
            },
            {
              name: "MS Office",
              color: "bg-foreground/10 text-foreground border-border",
            },
          ],
        },
      ],
    },
    projects: {
      eyebrow: "// Engineering Portfolio",
      headlinePrefix: "Projects, Experience & ",
      headlineHighlight: "Achievements",
      subtitle:
        "Academic research, NLC India Limited TPS-II industrial experience, CAD/CAE certifications, and symposium awards.",
      categories: [
        "All",
        "Featured",
        "Experience",
        "Research",
        "Achievements",
        "Certifications",
      ],
      emptyText: "No items match the selected filter.",
      items: [
        {
          title: "EDM of WS₂/Cu Composites (UG Project)",
          category: "UG Research Project",
          description:
            "Manufactured 60% WS₂ – 40% Cu composites via powder metallurgy and investigated machinability using Electrical Discharge Machining. Applied Design of Experiments (DoE) and Response Surface Methodology (RSM) to model machining characteristics and identify significant parameters.",
          techStack: [
            "Powder Metallurgy",
            "EDM",
            "DoE",
            "RSM",
            "Statistical Modeling",
          ],
          githubUrl: "",
          liveUrl: "",
          lock: true,
          featured: true,
          tags: ["Research"],
        },
        {
          title: "NLC India Limited — Apprentice Trainee",
          category: "TPS-II • LHS Division (6 Mo)",
          description:
            "Gained practical exposure to lignite and fuel handling operations in a thermal power plant. Handled SAP-based procurement and material workflows including oil/material purchase processes, case opening, and CMR-related activities.",
          techStack: [
            "Thermal Power Plant",
            "Lignite Handling",
            "SAP ERP",
            "Procurement",
          ],
          githubUrl: "",
          liveUrl: "",
          lock: true,
          featured: true,
          tags: ["Experience"],
        },
        {
          title: "Resilience ’24 — Dual 1st Place Awards",
          category: "UCE Villupuram (2024)",
          description:
            "Won 1st Place in CAD Craft and 1st Place in Paper Presentation at the Resilience ’24 Symposium hosted by University College of Engineering, Villupuram.",
          techStack: ["CAD Craft", "Paper Presentation", "1st Place"],
          githubUrl: "",
          liveUrl: "",
          lock: true,
          featured: true,
          tags: ["Achievements"],
        },
        {
          title: "Bus Depot — Industrial Internship",
          category: "2 Weeks Internship",
          description:
            "Gained hands-on practical exposure to vehicle maintenance, routine inspection checklists, and mechanical workshop activities.",
          techStack: ["Vehicle Maintenance", "Inspection", "Workshop"],
          githubUrl: "",
          liveUrl: "",
          lock: true,
          tags: ["Experience"],
        },
        {
          title: "CAD/CAE Software Certifications",
          category: "Design & Simulation",
          description:
            "Completed certifications covering 2D drafting, 3D parametric modeling, assembly design, and engineering analysis across five industry-standard tools.",
          techStack: ["AutoCAD", "CATIA V5", "SolidWorks", "Creo", "ANSYS"],
          githubUrl: "",
          liveUrl: "",
          lock: true,
          tags: ["Certifications"],
        },
        {
          title: "Titan Leap — Employability Training",
          category: "Naandi Foundation",
          description:
            "Completed the Employment Skill Development Training Program focused on workplace readiness, communication, teamwork, and problem solving.",
          techStack: ["Teamwork", "Problem Solving", "Time Management"],
          githubUrl: "",
          liveUrl: "",
          lock: true,
          tags: ["Certifications"],
        },
      ],
    },
    skills: {
      eyebrow: "// Engineering Competencies",
      headlinePrefix: "Mechanical & Power ",
      headlineHighlight: "Skills",
      subtitle:
        "Certified CAD/CAE tools, industrial ERP & plant exposure, programming fundamentals, and office productivity tools.",
      bannerEyebrow: "// Dual Advantage",
      bannerTitle: "Mechanical Engineering + Software Skills",
      bannerSubtitle:
        "Switch to the IT view in the header to explore my React, Java, Python, MySQL, and GenAI software projects.",
      categories: [
        {
          title: "CAD / CAE Design (Certified)",
          description:
            "Certified drafting, 3D modeling, and engineering simulation tools.",
          icon: Settings,
          skills: [
            { name: "AutoCAD", icon: Box },
            { name: "CATIA V5", icon: Layers },
            { name: "SolidWorks", icon: Box },
            { name: "Creo", icon: Settings },
            { name: "ANSYS", icon: Activity },
          ],
        },
        {
          title: "Plant & Industrial Systems",
          description:
            "Hands-on thermal plant exposure and industrial tooling.",
          icon: Flame,
          skills: [
            { name: "Lignite & Fuel Handling", icon: Flame },
            { name: "SAP (Industrial ERP)", icon: Database },
            { name: "Arduino Uno", icon: Cpu },
            { name: "Maintenance & Inspection", icon: Wrench },
          ],
        },
        {
          title: "Programming & Productivity",
          description:
            "Software fundamentals and technical documentation tools.",
          icon: Terminal,
          skills: [
            { name: "Java", icon: Terminal },
            { name: "Python", icon: Code2 },
            { name: "MS Excel", icon: Database },
            { name: "MS Word & PowerPoint", icon: FileCode },
          ],
        },
        {
          title: "Professional Strengths",
          description:
            "Key traits developed through plant training and symposiums.",
          icon: ShieldCheck,
          skills: [
            { name: "Problem Solving", icon: Activity },
            { name: "Attention to Details", icon: Gauge },
            { name: "Teamwork & Adaptability", icon: HardHat },
            { name: "Quick Learning", icon: Zap },
          ],
        },
      ],
    },
    contact: {
      eyebrow: "// Contact",
      headlinePrefix: "Reach Out for ",
      headlineHighlight: "Opportunities",
      subtitle:
        "Open to power plant engineering, GET, operations, maintenance, and mechanical design roles. Call +91 9363619476 or send a message below.",
      messagePlaceholder:
        "Share details about the plant role, internship, or engineering opportunity...",
      availabilityTitle: "Open to Engineering Roles",
      availabilityHeading: "Ready for power & mechanical teams",
      availabilityBody:
        "B.E. Mechanical (2025) pursuing PGDC in Power Plant Engineering at NPTI SR, Neyveli. Experience at NLC India Limited (TPS-II, LHS Division).",
    },
  },
};
