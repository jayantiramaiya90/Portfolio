"use client";

import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Mail, Phone, ExternalLink, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const skills = [
  { name: "React", level: 90 },
  { name: "Next.js", level: 85 },
  { name: "Tailwind CSS", level: 95 },
  { name: "JavaScript", level: 90 },
  { name: "TypeScript", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "Git/GitHub", level: 85 },
  { name: "REST APIs", level: 80 },
];

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with cart, checkout, and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description: "A collaborative task manager with real-time updates and team features.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Socket.io"],
    github: "#",
    live: "#",
  },
  {
    title: "Portfolio Generator",
    description: "A dynamic portfolio builder with customizable themes and sections.",
    tech: ["React", "Tailwind CSS", "Firebase"],
    github: "#",
    live: "#",
  },
];

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = navLinks.map(link => link.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-gray-950/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-xl font-bold tracking-tight">
            <span className="text-indigo-400">{"<"}</span>
            RJ
            <span className="text-indigo-400">{"/>"}</span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors hover:text-indigo-400 ${
                    activeSection === link.href.replace("#", "") ? "text-indigo-400" : "text-gray-300"
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.replace("#", "") && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-indigo-400 rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden md:inline-flex rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors"
          >
            Hire Me
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-white/10">
            <ul className="flex flex-col px-6 py-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-3 text-gray-300 hover:text-indigo-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full rounded-lg bg-indigo-500 px-5 py-3 text-center font-semibold text-white hover:bg-indigo-600 transition-colors"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(99,102,241,0.1),transparent_50%)]" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(99,102,241,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(99,102,241,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
            </span>
            Available for freelance work
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Ramaiya Jayanti
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl">
            Software Engineer & Frontend Developer crafting{" "}
            <span className="text-white">fast</span>,{" "}
            <span className="text-white">elegant</span>, and{" "}
            <span className="text-white">scalable</span> web experiences.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-xl bg-indigo-500 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-600 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
            >
              View My Work
              <ExternalLink size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/30"
            >
              Get In Touch
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="mailto:ramaiyajayanti@gmail.com" className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-gray-500" />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950" />
        
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
              What I Do
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Tech I Work With
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              I specialize in modern web technologies to build responsive, performant, and user-friendly applications.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-indigo-500/50 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">{skill.name}</span>
                  <span className="text-sm text-indigo-400">{skill.level}%</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-indigo-500/50"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-24">
        <div className="absolute inset-0 bg-gray-950" />
        
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Image */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div className="aspect-square overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
                <div className="flex h-full items-center justify-center">
                  <span className="text-8xl font-bold text-indigo-400/30">RJ</span>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-2xl border border-indigo-500/30 bg-indigo-500/10" />
              <div className="absolute -top-4 -left-4 h-24 w-24 rounded-2xl border border-purple-500/30 bg-purple-500/10" />
            </div>

            {/* Content */}
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
                About Me
              </span>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Passionate Developer & <br />
                <span className="text-indigo-400">Problem Solver</span>
              </h2>
              <div className="mt-6 space-y-4 text-gray-400">
                <p>
                  I&apos;m an IT student and frontend-focused developer with a deep passion for creating beautiful, 
                  functional, and user-centered digital experiences. With a strong foundation in modern JavaScript 
                  and its ecosystem, I bring ideas to life through clean code and intuitive design.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source 
                  projects, or sharing knowledge with the developer community.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
                <div>
                  <div className="text-3xl font-bold text-indigo-400">2+</div>
                  <div className="mt-1 text-sm text-gray-400">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-indigo-400">15+</div>
                  <div className="mt-1 text-sm text-gray-400">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-indigo-400">10+</div>
                  <div className="mt-1 text-sm text-gray-400">Happy Clients</div>
                </div>
              </div>

              <a
                href="/resume.pdf"
                className="mt-8 inline-flex items-center gap-2 rounded-xl border border-indigo-500 px-6 py-3 font-semibold text-indigo-400 transition-all hover:bg-indigo-500 hover:text-white"
              >
                Download Resume
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950" />
        
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
              My Work
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              Here are some of my recent projects that showcase my skills and passion for development.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all hover:border-indigo-500/50 hover:bg-white/10"
              >
                {/* Project Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-indigo-500/20 to-purple-500/20 p-6">
                  <div className="flex h-full items-center justify-center">
                    <span className="text-4xl font-bold text-white/20">0{index + 1}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                    >
                      <Github size={18} />
                      Code
                    </a>
                    <a
                      href={project.live}
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-24">
        <div className="absolute inset-0 bg-gray-950" />
        
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
            Get In Touch
          </span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            I&apos;m currently available for freelance work and exciting opportunities. 
            If you have a project in mind, let&apos;s build something amazing together.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <a
              href="mailto:ramaiyajayanti@gmail.com"
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 transition-all hover:border-indigo-500/50 hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20">
                <Mail className="text-indigo-400" size={24} />
              </div>
              <div className="text-left">
                <div className="text-sm text-gray-400">Email</div>
                <div className="font-semibold text-white group-hover:text-indigo-400 transition-colors">
                  ramaiyajayanti@gmail.com
                </div>
              </div>
            </a>

            <a
              href="tel:+918780735331"
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 transition-all hover:border-indigo-500/50 hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20">
                <Phone className="text-indigo-400" size={24} />
              </div>
              <div className="text-left">
                <div className="text-sm text-gray-400">Phone</div>
                <div className="font-semibold text-white group-hover:text-indigo-400 transition-colors">
                  +91 8780735331
                </div>
              </div>
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all hover:border-indigo-500/50 hover:bg-white/10 hover:text-indigo-400"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all hover:border-indigo-500/50 hover:bg-white/10 hover:text-indigo-400"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-gray-950 py-8">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <span>Designed & Built by</span>
            <span className="font-semibold text-indigo-400">Ramaiya Jayanti</span>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
