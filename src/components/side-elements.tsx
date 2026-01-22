"use client";

import { Github, Linkedin, Twitter } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: Linkedin,
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: Twitter,
  },
];

export function SideElements() {
  return (
    <>
      {/* Left Side - Social Links */}
      <div className="hidden md:flex fixed left-8 lg:left-12 bottom-0 flex-col items-center gap-6 z-40">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all"
            aria-label={link.name}
          >
            <link.icon size={20} />
          </a>
        ))}
        <div className="w-px h-24 bg-muted-foreground/50" />
      </div>

      {/* Right Side - Email */}
      <div className="hidden md:flex fixed right-8 lg:right-12 bottom-0 flex-col items-center gap-6 z-40">
        <a
          href="mailto:ramaiyajayanti@gmail.com"
          className="text-muted-foreground hover:text-primary transition-colors font-mono text-xs tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          ramaiyajayanti@gmail.com
        </a>
        <div className="w-px h-24 bg-muted-foreground/50" />
      </div>
    </>
  );
}
