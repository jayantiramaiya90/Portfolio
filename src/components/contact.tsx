"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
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
      id="contact"
      className="py-24 px-6"
    >
      <div
        className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-primary font-mono text-sm mb-4">
          <span className="mr-2">04.</span>
          What&apos;s Next?
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Get In Touch
        </h2>

        <p className="text-muted-foreground text-lg leading-relaxed mb-12">
          I&apos;m currently looking for new opportunities. Whether you have a question,
          want to collaborate on a project, or just want to say hi, my inbox is always
          open. I&apos;ll try my best to get back to you!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <a
            href="mailto:ramaiyajayanti@gmail.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail size={18} />
            <span>ramaiyajayanti@gmail.com</span>
          </a>
          <a
            href="tel:+918780735331"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone size={18} />
            <span>+91 8780735331</span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm mb-12">
          <MapPin size={16} />
          <span>India</span>
        </div>

        <a
          href="mailto:ramaiyajayanti@gmail.com"
          className="inline-block rounded-md border border-primary px-10 py-4 text-primary font-mono text-sm hover:bg-primary/10 transition-colors"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
