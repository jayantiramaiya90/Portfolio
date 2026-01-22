"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

const experiences = [
  {
    title: "Frontend Developer",
    company: "Tech Company",
    companyUrl: "#",
    date: "2024 — Present",
    description: [
      "Develop and maintain modern web applications using React and Next.js",
      "Collaborate with UI/UX designers to implement responsive designs",
      "Write clean, maintainable code following best practices",
      "Participate in code reviews and contribute to team knowledge sharing",
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Web Development Intern",
    company: "Startup Inc",
    companyUrl: "#",
    date: "2023 — 2024",
    description: [
      "Built responsive landing pages and UI components",
      "Assisted in developing RESTful APIs using Node.js",
      "Implemented user authentication and authorization features",
    ],
    skills: ["JavaScript", "Node.js", "MongoDB", "Express"],
  },
  {
    title: "Freelance Developer",
    company: "Self-Employed",
    companyUrl: "#",
    date: "2022 — 2023",
    description: [
      "Designed and developed custom websites for small businesses",
      "Managed client relationships and project timelines",
      "Delivered high-quality solutions within budget constraints",
    ],
    skills: ["HTML/CSS", "JavaScript", "WordPress", "Figma"],
  },
];

export function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-24 px-6 bg-secondary/30"
    >
      <div
        className={`mx-auto max-w-4xl transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl font-bold text-foreground whitespace-nowrap">
            <span className="text-primary font-mono text-xl mr-2">02.</span>
            Where I&apos;ve Worked
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Tab List */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border">
            {experiences.map((exp, index) => (
              <button
                key={exp.company}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-3 text-sm font-mono whitespace-nowrap text-left transition-all
                  ${
                    activeTab === index
                      ? "text-primary border-b-2 md:border-b-0 md:border-l-2 border-primary bg-primary/5"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5 border-b-2 md:border-b-0 md:border-l-2 border-transparent"
                  }
                `}
              >
                {exp.company}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 min-h-[300px]">
            <h3 className="text-xl font-semibold text-foreground mb-1">
              {experiences[activeTab].title}{" "}
              <a
                href={experiences[activeTab].companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                @ {experiences[activeTab].company}
                <ExternalLink size={14} />
              </a>
            </h3>
            <p className="text-muted-foreground font-mono text-sm mb-4">
              {experiences[activeTab].date}
            </p>
            <ul className="space-y-3">
              {experiences[activeTab].description.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-muted-foreground text-sm leading-relaxed"
                >
                  <span className="text-primary mt-1">▹</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-6">
              {experiences[activeTab].skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
