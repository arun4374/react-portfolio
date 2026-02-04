import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import  quickJson from "@/assets/quickJson.jpeg";
import  signlang from "@/assets/signlan.png";
import  studentManagement from "@/assets/studentmanagement.png";

const projects = [
  {
    title: "Student Management System",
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
    description:
      "An AI-powered web platform that analyzes user skills and provides personalized career suggestions, roadmaps, and job recommendations using GenAI APIs.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    techStack: ["HTML", "CSS", "JavaScript", "GenAI APIs"],
    githubUrl: "",
    liveUrl: "https://nebulalearn.signlearnings.com/",
    lock: true,
    featured: true,
    tags: ["Web Development", "SaaS", "AI", "React"],
  },
  {
    title: "Sign Language Translator",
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
    description:
      "A lightweight VS Code extension that quickly formats, validates, and previews JSON data to improve developer productivity.",
    image: quickJson,
    techStack: ["JavaScript", "TypeScript", "VS Code API"],
    githubUrl: "https://github.com/arun4374/QuickJson",
    liveUrl: "https://marketplace.visualstudio.com/items?itemName=quickpicker.quickjson",
    lock: false,
    featured: true,
    tags: ["Tooling"],
  },
  {
    title: "AI Image Generator Chatbox",
    description:
      "A simple AI-powered image generation chat interface built with vanilla web technologies for experimenting with prompt-based image creation.",
image: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?w=600&h=400&fit=crop",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "",
    liveUrl: "",
    lock: true,
    tags: ["Web Development", "AI"],
  },
  {
    title: "YouTube Clone",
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
];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const categories = ["All", "Featured", "React", "SaaS", "Web Development"];

  const filteredProjects = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Featured") return project.featured;
    if (filter === "React") {
      return project.techStack.some((t) => t.toLowerCase() === "react") || project.tags?.includes("React");
    }
    return project.tags?.includes(filter);
  });

  const visibleProjects = filteredProjects.slice(0, visibleCount);

  const handleFilterChange = (category: string) => {
    setFilter(category);
    setVisibleCount(6);
  };

  return (
    <PageTransition>
      <main className="pt-24 pb-16">
        <div className="container">
          <SectionHeading
            title="Projects"
            subtitle="Real-world projects showcasing my skills in full stack development, AI, and web technologies"
          />

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => handleFilterChange(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>

          {visibleCount < filteredProjects.length && (
            <div className="flex justify-center mt-12">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setVisibleCount((prev) => prev + 6)}
              >
                Load More
              </Button>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  );
};

export default Projects;
