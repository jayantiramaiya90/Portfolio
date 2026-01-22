"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div
        className={`relative z-10 max-w-4xl transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-primary font-mono text-sm mb-4 tracking-wide">
          Hi, my name is
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight">
          Ramaiya Jayanti.
        </h1>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-muted-foreground mb-6">
          I build things for the web.
        </h2>

        <p className="text-muted-foreground text-lg max-w-xl mb-10 leading-relaxed">
          I&apos;m a software engineer and frontend developer specializing in building
          exceptional digital experiences. Currently focused on creating accessible,
          human-centered products with modern web technologies.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-6 mb-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="mailto:ramaiyajayanti@gmail.com"
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 rounded-md border border-primary px-8 py-4 text-primary font-mono text-sm hover:bg-primary/10 transition-colors"
        >
          Explore my work
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center">
          <div className="w-1 h-2 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
