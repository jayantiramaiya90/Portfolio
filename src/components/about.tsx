"use client";

import { useEffect, useRef, useState } from "react";

const skills = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "Git & GitHub",
  "REST APIs",
];

export function About() {
  const [isVisible, setIsVisible] = useState(false);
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
      id="about"
      className="py-24 px-6"
    >
      <div
        className={`mx-auto max-w-4xl transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl font-bold text-foreground whitespace-nowrap">
            <span className="text-primary font-mono text-xl mr-2">01.</span>
            About Me
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Hello! I&apos;m Ramaiya, a passionate software engineer and frontend developer
              based in India. I enjoy creating things that live on the internet, whether
              that be websites, applications, or anything in between.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m an IT student with a strong focus on modern JavaScript frameworks
              and clean, scalable UI development. My goal is to always build products
              that provide pixel-perfect, performant experiences.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Here are a few technologies I&apos;ve been working with recently:
            </p>

            <ul className="grid grid-cols-2 gap-2 mt-6">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="text-primary">▹</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative group">
            <div className="relative rounded-md overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
              <div className="w-full aspect-square bg-secondary rounded-md flex items-center justify-center">
                <span className="text-6xl font-bold text-primary/30">RJ</span>
              </div>
            </div>
            <div className="absolute -z-10 top-4 left-4 w-full h-full border-2 border-primary rounded-md group-hover:top-3 group-hover:left-3 transition-all duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
