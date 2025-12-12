"use client";

import React, { JSX, useCallback, useEffect, useMemo, useState } from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Page(): JSX.Element {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [displayedText, setDisplayedText] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const fullName = "Neelam Gauchan";
  const title = "Full-Stack Developer";
  const summary =
    "I design and build reliable, maintainable web applications. Focused on React, Next.js, and scalable backend systems.";

  const sections = useMemo(
    () => ["Home", "About", "Projects", "Techstack", "Contact"],
    []
  );

  // IntersectionObserver to update active section
  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: "-35% 0px -35% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Typewriter effect for name
  useEffect(() => {
    let cancelled = false;
    let i = 0;
    function type() {
      if (cancelled) return;
      setDisplayedText(fullName.slice(0, i));
      if (i < fullName.length) {
        i++;
        setTimeout(type, 100);
      }
    }
    type();
    return () => {
      cancelled = true;
    };
  }, [fullName]);

  const scrollToSection = useCallback((id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cardHover = {
    whileHover: {
      y: -6,
      scale: 1.02,
      boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
    },
  };

  const projects = [
    {
      title: "Agora Livestock",
      category: "Marketplace Platform",
      description:
        "Developed a livestock marketplace and reporting modules using Next.js, improving performance and user experience.",
      tech: ["Next.js", "React", "AWS", "Tailwind"],
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      title: "Hover IT",
      category: "Frontend Development",
      description:
        "Implemented UI using Material UI, integrated AWS Cognito, Stripe, and real-time chat/notifications with WebSockets.",
      tech: ["React", "Material UI", "AWS Cognito", "Stripe", "WebSockets"],
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      title: "Telegauge",
      category: "Data Visualization",
      description:
        "Created interactive dashboards with Chart.js and WebSockets for real-time metric updates.",
      tech: ["React", "Chart.js", "WebSockets"],
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      title: "CareTaskr",
      category: "Task Management",
      description:
        "Built responsive UI with Material UI, integrated Google Maps, calendar features, and NgRx for state management.",
      tech: ["React", "Material UI", "Google Maps API", "NgRx"],
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      title: "Cribber",
      category: "Web App Replication",
      description:
        "Replicated an iOS app into a responsive web application, maintaining feature parity across devices.",
      tech: ["React", "Next.js", "Responsive Design"],
      liveUrl: "#",
      repoUrl: "#",
    },
  ];

  const techStack = [
    { name: "React.js", icon: "/icons/react.svg" },
    { name: "Next.js", icon: "/icons/nextjs.svg" },
    { name: "Angular", icon: "/icons/angular.png" },
    { name: "JavaScript", icon: "/icons/javascript.svg" },
    { name: "TypeScript", icon: "/icons/typescript.svg" },
    { name: "PHP (Laravel)", icon: "/icons/php.svg" },
    { name: "MySQL", icon: "/icons/mysql.svg" },
    { name: "PostgreSQL", icon: "/icons/postgres.svg" },
    { name: "AWS", icon: "/icons/aws.svg" },
    { name: "Docker", icon: "/icons/docker.svg" },
    { name: "Git", icon: "/icons/github.png" },
    { name: "Jira", icon: "/icons/jira.svg" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-gray-100 antialiased">
      {/* Header */}
      <header className="backdrop-blur-sm bg-gray-900/70 border-b border-gray-700 fixed inset-x-0 top-0 z-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("home");
                }}
                className="text-lg font-semibold text-teal-400 hover:text-teal-300 transition"
              >
                Neelam Gauchan
              </Link>
              <span className="hidden md:inline-block text-sm text-gray-400">
                {title}
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              {sections.map((s) => (
                <button
                  key={s}
                  onClick={() => scrollToSection(s)}
                  className={`relative cursor-pointer text-sm px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                    activeSection === s
                      ? "text-teal-400 font-medium"
                      : "text-gray-400 hover:text-teal-300"
                  }`}
                  aria-current={activeSection === s ? "page" : undefined}
                >
                  {s}
                  <motion.span
                    layout
                    initial={{ width: 0 }}
                    animate={{ width: activeSection === s ? "100%" : "0%" }}
                    transition={{ duration: 0.28 }}
                    className="absolute left-0 bottom-0 h-[2px] bg-teal-400 rounded"
                  />
                </button>
              ))}
              <a
                href="/resume.pdf"
                download
                className="ml-2 inline-flex items-center gap-2 px-3 py-1.5 bg-teal-400 text-gray-900 text-sm rounded-md hover:bg-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              >
                Resume
              </a>
            </nav>

            <div className="md:hidden">
              <button
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="p-2 rounded-md border border-gray-700 bg-gray-800"
                onClick={() => setMobileOpen((v) => !v)}
              >
                <svg
                  className="w-5 h-5 text-gray-100"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  {mobileOpen ? (
                    <path
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-700">
            <div className="px-4 py-3 flex flex-col gap-2">
              {sections.map((s) => (
                <button
                  key={s}
                  onClick={() => scrollToSection(s)}
                  className={`text-left px-3 py-2 rounded-md ${
                    activeSection === s
                      ? "bg-gray-800 text-teal-400"
                      : "text-gray-400 hover:bg-gray-800 hover:text-teal-300"
                  }`}
                >
                  {s}
                </button>
              ))}
              <a
                href="/resume.pdf"
                download
                className="mt-2 px-3 py-2 rounded-md bg-teal-400 text-gray-900 text-center hover:bg-teal-300 transition"
              >
                Download Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <motion.section
          id="Home"
          className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 min-h-[90vh] flex items-center overflow-hidden"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {/* Moving Background Blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ x: [0, 50, -50, 0], y: [0, -30, 30, 0] }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="absolute w-40 h-40 bg-teal-500/20 rounded-full top-10 left-5 blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -40, 40, 0], y: [0, 20, -20, 0] }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="absolute w-60 h-60 bg-teal-400/20 rounded-full bottom-20 right-10 blur-3xl"
            />
            <motion.div
              animate={{ x: [0, 60, -60, 0], y: [0, -25, 25, 0] }}
              transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
              className="absolute w-32 h-32 bg-teal-300/15 rounded-full top-1/2 left-1/2 blur-2xl"
            />
          </div>

          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center relative z-10">
            {/* LEFT — Intro Text */}
            <div className="md:col-span-7 space-y-6">
              <motion.p
                variants={fadeUp}
                className="text-teal-400 font-medium uppercase tracking-widest text-sm md:text-base"
              >
                Hi, I am
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-6xl font-extrabold text-gray-100 leading-tight drop-shadow-lg"
              >
                {displayedText}
              </motion.h1>

              <motion.h2
                variants={fadeUp}
                className="text-2xl md:text-3xl font-semibold text-gray-300"
              >
                {title}
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-gray-300 max-w-xl text-lg leading-relaxed"
              >
                {summary}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-4 mt-6"
              >
                <a
                  href="/resume.pdf"
                  download
                  className="px-7 py-3 bg-teal-400 text-gray-900 rounded-lg shadow-lg hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] hover:scale-105 transition duration-300 font-medium"
                >
                  Download Resume
                </a>
                <button
                  onClick={() => scrollToSection("Projects")}
                  className="px-7 py-3 border border-teal-400 text-teal-400 rounded-lg shadow hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:bg-teal-500 hover:text-gray-100 transition duration-300 font-medium"
                >
                  View My Work
                </button>
              </motion.div>
            </div>

            {/* RIGHT — Profile Card (Improved with Gradient Border + Shadow) */}
            <div className="md:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="rounded-2xl border-4 border-gradient-to-br from-teal-400 via-teal-500 to-teal-600 overflow-hidden w-64 h-64 md:w-72 md:h-72 relative shadow-2xl"
              >
                <Image
                  src="/assets/neelam-dp.png"
                  alt="Profile Image"
                  fill
                  className="object-cover rounded-2xl"
                />
              </motion.div>
            </div>
          </div>
        </motion.section>
        {/* About Section */}
        <section
          id="About"
          className="py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"
        >
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
            {/* LEFT — About Text */}
            <motion.div
              className="md:col-span-7 space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-teal-400 mb-4">
                About Me
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg md:text-xl">
                I am a Full-Stack Developer with a Bachelors degree in Computer
                Engineering and over 5 years of experience building scalable,
                maintainable web applications. I specialize in React, Next.js,
                Node.js, and cloud-based systems, with a focus on clean code,
                reliability, and user experience.
              </p>
            </motion.div>

            {/* RIGHT — Stats Cards */}
            <motion.div
              className="md:col-span-5 grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div className="bg-gray-800 rounded-2xl p-6 flex flex-col items-center shadow-lg hover:shadow-2xl transition">
                <span className="text-teal-400 text-3xl md:text-4xl font-bold">
                  5+
                </span>
                <span className="text-gray-300 mt-2 text-center text-sm md:text-base">
                  Years Experience
                </span>
              </div>
              <div className="bg-gray-800 rounded-2xl p-6 flex flex-col items-center shadow-lg hover:shadow-2xl transition">
                <span className="text-teal-400 text-3xl md:text-4xl font-bold">
                  10+
                </span>
                <span className="text-gray-300 mt-2 text-center text-sm md:text-base">
                  Projects Completed
                </span>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Projects Section */}
        <section id="Projects" className="py-24 bg-gray-900">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-teal-400 mb-12">
              View My Projects
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {projects.map((p) => (
                <motion.div
                  key={p.title}
                  {...cardHover}
                  className="bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-700 hover:shadow-2xl transition"
                >
                  <p className="text-xs text-teal-400 uppercase tracking-wide">
                    {p.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-gray-100">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-300">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 rounded-md border border-gray-700 text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-3 justify-end">
                    <a
                      href={p.liveUrl}
                      className="text-sm text-teal-400 hover:underline"
                    >
                      Live
                    </a>
                    <a
                      href={p.repoUrl}
                      className="text-sm text-gray-300 hover:underline"
                    >
                      Code
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* TechStack Section */}

        <motion.section
          id="Techstack"
          className="relative py-24 bg-gradient-to-b from-gray-950 to-gray-900 overflow-hidden"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {/* Subtle Background Blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.05 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute w-72 h-72 bg-teal-400/20 rounded-full top-1/4 left-1/4 blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.05 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute w-64 h-64 bg-purple-400/15 rounded-full bottom-1/3 right-1/3 blur-2xl"
            />
          </div>

          <div className="relative max-w-6xl mx-auto px-6">
            {/* Section Heading */}
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-semibold text-teal-400 mb-12 text-center md:text-left"
            >
              Tech Stack
              <span className="block w-24 h-1 mt-2 bg-teal-500 rounded-full"></span>
            </motion.h2>

            {/* Tech Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {techStack.map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={fadeUp} // child uses the fadeUp variant
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  whileHover={{ scale: 1.04, y: -6 }} // hover micro-interaction
                  className="flex flex-col items-center gap-2 p-4 bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition cursor-default"
                >
                  {/* Icon (visible immediately) */}
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={44}
                    height={44}
                    className="object-contain"
                  />

                  {/* Tech Name */}
                  <span className="text-sm md:text-base font-medium text-gray-200 text-center">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Simple Contact Section */}
        {/* Contact Section */}
        {/* Contact Section */}
        {/* Contact Section (no card, new CTA button, SVG social icons) */}
        <section
          id="Contact"
          className="py-32 bg-gradient-to-b from-gray-900 via-gray-950 to-black relative"
        >
          {/* Soft accent behind heading */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60%] h-64 bg-teal-500/10 blur-3xl rounded-full" />
          </div>

          <div className="relative max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-teal-400 mb-6 tracking-tight">
              Let&apos;s Connect
            </h2>

            <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              Have a project, a question, or just want to say hi? I’m happy to
              chat — drop a message and I’ll reply soon.
            </p>

            {/* New CTA: gradient pill with icon */}
            <a
              href="mailto:neelam@example.com"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-lg font-semibold
                 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 text-gray-900
                 shadow-xl hover:scale-105 hover:brightness-105 transition-transform duration-200"
              aria-label="Email Neelam"
            >
              {/* mail SVG */}
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 7.5v9A2.5 2.5 0 0 0 5.5 19h13A2.5 2.5 0 0 0 21 16.5v-9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 7.5L12 13 3 7.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Message me
            </a>

            {/* Accent divider */}
            <div className="mt-12 mb-6 w-20 h-[2px] bg-teal-400/60 mx-auto rounded-full"></div>

            {/* Social icons with labels (SVGs) */}
            <div className="flex items-center justify-center gap-8 mt-6">
              <a
                href="https://github.com/gauchannelam"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-6 h-6 text-gray-300 group-hover:text-teal-300 transition"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.1 1 2.5 1 4.98 2.12 4.98 3.5zM0 8.5h5V24H0zM8.5 8.5h4.8v2.1h.1c.7-1.2 2.4-2.4 4.9-2.4 5.2 0 6.2 3.4 6.2 7.8V24h-5V17.2c0-1.6 0-3.7-2.3-3.7s-2.7 1.8-2.7 3.6V24h-5V8.5z" />
                </svg>
                {/* <span className="text-sm text-gray-300 hidden sm:inline">
                  LinkedIn
                </span> */}
              </a>

              <a
                href="https://www.linkedin.com/in/neelamgauchan/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2"
                aria-label="GitHub"
              >
                <svg
                  className="w-6 h-6 text-gray-300 group-hover:text-teal-300 transition"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M12 .5A12 12 0 0 0 0 12.5c0 5.3 3.4 9.8 8 11.4.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.5-3.9-1.5-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6.7 1.6.7.9 1.6 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.4 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.8.2 3.1.1 3.4.8.8 1.2 2 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .3.2.7.8.6 4.6-1.6 8-6.1 8-11.4A12 12 0 0 0 12 .5z" />
                </svg>
                {/* <span className="text-sm text-gray-300 hidden sm:inline">
                  GitHub
                </span> */}
              </a>
            </div>

            <p className="mt-10 text-xs text-gray-500">
              Or copy email:{" "}
              <span className="text-gray-300">neelam@example.com</span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
