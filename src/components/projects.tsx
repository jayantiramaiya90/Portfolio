"use client";

import { useEffect, useRef, useState } from "react";
import { Github, ExternalLink, Folder } from "lucide-react";

const featuredProjects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with product management, shopping cart, secure checkout, and admin dashboard. Built with a focus on performance and user experience.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Stripe", "PostgreSQL"],
    github: "#",
    live: "#",
    image: null,
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management tool featuring real-time updates, drag-and-drop functionality, and team workspaces. Designed for productivity and seamless collaboration.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "#",
    live: "#",
    image: null,
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing projects and skills. Features smooth animations, dark theme, and optimized performance.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    github: "#",
    live: "#",
    image: null,
  },
];

const otherProjects = [
  {
    title: "Weather Dashboard",
    description:
      "A weather app that displays current conditions and forecasts using data from multiple APIs.",
    tech: ["React", "OpenWeather API", "Chart.js"],
    github: "#",
    live: "#",
  },
  {
    title: "Recipe Finder",
    description:
      "Search and save recipes from around the world. Includes filtering by ingredients and dietary restrictions.",
    tech: ["Vue.js", "Spoonacular API", "Vuex"],
    github: "#",
    live: "#",
  },
  {
    title: "URL Shortener",
    description:
      "A simple URL shortening service with click analytics and custom short codes.",
    tech: ["Node.js", "Express", "Redis"],
    github: "#",
    live: "#",
  },
  {
    title: "Markdown Editor",
    description:
      "A real-time markdown editor with live preview, syntax highlighting, and export options.",
    tech: ["React", "Marked.js", "CodeMirror"],
    github: "#",
    live: "#",
  },
  {
    title: "Budget Tracker",
    description:
      "Track expenses and income with visual charts. Supports multiple currencies and categories.",
    tech: ["React", "D3.js", "LocalStorage"],
    github: "#",
    live: null,
  },
  {
    title: "Chat Application",
    description:
      "Real-time chat app with private messaging, group chats, and file sharing capabilities.",
    tech: ["Socket.io", "Express", "MongoDB"],
    github: "#",
    live: "#",
  },
];

export function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-24 px-6">
      <div
        className={`mx-auto max-w-5xl transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl font-bold text-foreground whitespace-nowrap">
            <span className="text-primary font-mono text-xl mr-2">03.</span>
            Things I&apos;ve Built
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-20">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className={`relative grid md:grid-cols-12 gap-4 items-center ${
                index % 2 === 1 ? "md:text-right" : ""
              }`}
            >
              {/* Project Image */}
              <div
                className={`md:col-span-7 relative group ${
                  index % 2 === 1 ? "md:col-start-6" : ""
                }`}
              >
                <div className="relative rounded-md overflow-hidden bg-secondary aspect-video">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300 z-10" />
                  <div className="w-full h-full flex items-center justify-center">
                    <Folder
                      size={64}
                      className="text-primary/30"
                      strokeWidth={1}
                    />
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div
                className={`md:col-span-6 md:absolute ${
                  index % 2 === 1
                    ? "md:left-0 md:text-left"
                    : "md:right-0 md:text-right"
                } z-20`}
              >
                <p className="text-primary font-mono text-sm mb-2">
                  Featured Project
                </p>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {project.title}
                </h3>
                <div className="bg-card p-6 rounded-md shadow-lg mb-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <ul
                  className={`flex flex-wrap gap-3 text-xs font-mono text-muted-foreground mb-4 ${
                    index % 2 === 1 ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div
                  className={`flex gap-4 ${
                    index % 2 === 1 ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="text-center mb-12">
          <h3 className="text-xl font-bold text-foreground">
            Other Noteworthy Projects
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(showMore ? otherProjects : otherProjects.slice(0, 6)).map(
            (project) => (
              <div
                key={project.title}
                className="group bg-card p-6 rounded-md hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <Folder
                    size={40}
                    className="text-primary"
                    strokeWidth={1}
                  />
                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2 text-xs font-mono text-muted-foreground">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>

        {otherProjects.length > 6 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowMore(!showMore)}
              className="rounded-md border border-primary px-8 py-3 text-primary font-mono text-sm hover:bg-primary/10 transition-colors"
            >
              {showMore ? "Show Less" : "Show More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
