
"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";
import { SiGithub, SiInstagram, SiX } from "@icons-pack/react-simple-icons";

const projects = [
  {
    name: "VeriMark",
    description: "A product authenticity verification platform.",
    image: "/images/veri-mark app.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
    ],
    link: "https://veri-mark-six.vercel.app/",
  },
  {
    name: "Doka",
    description:
      "An appointment booking platform where service providers list their services and customers book them online.",
    image: "/images/Doka app.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    link: "https://doka-lilac.vercel.app/",
  },
  {
    name: "Invoice Application",
    description: "An application for managing invoices.",
    image: "/images/invoice-app.png",
    technologies: ["Next.js", "TypeScript", "React"],
    link: "https://invoice-app-blond-kappa.vercel.app/",
  },
];

const experiences = [
  {
    company: "Ayhomes Investment Limited",
    role: "Frontend Developer",
    period: "MAY 2024 — DEC 2025",
    location: "Lagos, Nigeria · Full-time, Onsite",
    website: "https://www.ayhomes.ng/",
    description: [
      "Built and maintained the company's real estate website, featuring property listings, property detail pages, inspection booking, a blog, and contact functionality.",
      "Developed the Ayhomes Client Portal using Next.js to manage client payment profiles, client records, consultants, downlines, commission structures, and unique customer batch numbers for the accounts department.",
      "Built a custom CRM for the admin department to generate invoices, deeds of investment, and land deeds.",
    ],
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "REST APIs",
    ],
  },
];

const technologyGroups = [
  {
    title: "Frontend",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & Database",
    technologies: ["Node.js", "PostgreSQL", "Supabase"],
  },
  {
    title: "Tools & Platforms",
    technologies: ["Git", "GitHub", "Resend", "Better Auth", "VS Code"],
  },
];

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Technologies", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/oriyemi",
    Icon: SiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/oriyemi-esan-0730833b2",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_oriyemi_?gwpx=MWk5MHplMWZmcGl3ZA%3D%3D&utm_source=qr",
    Icon: SiInstagram,
  },
  {
    label: "X",
    href: "https://x.com/yemixox?s=11",
    Icon: SiX,
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="portfolio">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <div>
          {/* INTRODUCTION */}
          <div>
            <h1 className="intro-name">Esan Oriyemi Faith</h1>

            <h2 className="intro-role">Frontend Developer</h2>

            <p className="intro-description">
              I build software that solves real-world problems, turns bold
              ideas into meaningful digital experiences, and makes everyday
              life simpler through technology.
            </p>
          </div>

          {/* SOCIAL LINKS */}
          <div className="social-links">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                {Icon ? (
                  <Icon size={21} />
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                )}
              </a>
            ))}
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="navigation" aria-label="Main navigation">
            {navigation.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span className="nav-line" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* RIGHT CONTENT */}
      <div className="content">
        {/* ABOUT */}
        <section id="about" className="section">
          <h2 className="section-label">About</h2>

          <p className="section-text">
            Hi there! I'm Faith, and I enjoy building things for the web. My
            journey into web development began in 2023, when I started learning
            HTML and CSS through YouTube tutorials and building simple landing
            pages. Along the way, I met Remi, who taught me programming from the
            ground up and helped turn my curiosity into a passion for building
            software.
          </p>

          <p className="section-text">
            I work primarily with React, Next.js, TypeScript, and Node.js. I
            enjoy turning ideas into practical solutions, building intuitive
            interfaces, and creating digital experiences that solve real-world
            problems. One of the projects I've been working on is{" "}
            <a
              href="https://veri-mark-six.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="verimark-link"
            >
              VeriMark
            </a>
            , a product authenticity verification platform designed to help
            people identify genuine products.
          </p>

          <p className="section-text">
            Outside of coding, I'm curious about technology, people, and how
            the world works. With a background in International Studies and
            Diplomacy, I enjoy exploring new ideas, having thoughtful
            conversations, and learning from different perspectives. When I'm
            not behind my screen, you'll probably find me catching up on the
            latest gist across social media or{" "}
            <span tabIndex={0} className="cooking-hover">
              <span className="cooking-word">cooking</span>

              <span className="chef-image">
                <Image
                  src="/images/lady-chef.png"
                  alt="Cute lady chef"
                  width={80}
                  height={80}
                  className="chef-illustration"
                />
              </span>
            </span>
            .
          </p>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <h2 className="section-label">Experience</h2>

          {experiences.map((experience) => (
            <article key={experience.company} className="experience-card">
              <div className="experience-date">{experience.period}</div>

              <div className="experience-details">
                <a
                  href={experience.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="experience-heading"
                >
                  <h3 className="experience-title">
                    {experience.role} · {experience.company}
                  </h3>

                  <ArrowUpRight size={16} className="experience-arrow" />
                </a>

                <p className="experience-location">{experience.location}</p>

                <div className="experience-description">
                  {experience.description.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>

                <div className="project-tags">
                  {experience.technologies.map((technology) => (
                    <span key={technology} className="project-tag">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <a
            href="/Faith_s_Resume__.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link resume-link"
          >
            View Full Résumé
            <ArrowUpRight size={17} />
          </a>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <h2 className="section-label">Projects</h2>

          <div className="projects-list">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card"
                aria-label={`Visit ${project.name}`}
              >
                <div className="project-thumbnail">
                  <img
                    src={project.image}
                    alt={`${project.name} project screenshot`}
                    loading="lazy"
                  />
                </div>

                <div className="project-content">
                  <h3 className="project-title">
                    {project.name}

                    <ArrowUpRight size={16} className="project-arrow" />
                  </h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="project-tag">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <a href="/archive" className="text-link archive-link">
            View Full Project Archive
            <ArrowUpRight size={17} />
          </a>
        </section>

        {/* TECHNOLOGIES */}
        <section id="skills" className="section">
          <h2 className="section-label">Technologies</h2>

          <p className="section-text">
            Here are some of the technologies and tools I use to build and
            bring ideas to life.
          </p>

          <div className="technology-list">
            {technologyGroups.map((group) => (
              <div key={group.title} className="technology-group">
                <h3 className="technology-category">{group.title}</h3>

                <div className="project-tags">
                  {group.technologies.map((technology) => (
                    <span key={technology} className="project-tag">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact-section">
          <h2 className="section-label">Get In Touch</h2>

          <div className="contact-content">
            <h3>Let's work together.</h3>

            <p>
              I'm always open to new opportunities, collaborations, and
              interesting projects. If you have an idea, a question, or simply
              want to connect, feel free to reach out. I'd love to hear from
              you.
            </p>

            <div className="contact-methods">
              {/* EMAIL */}
              <a
                href="mailto:oriyemiesan@gmail.com"
                className="contact-email"
              >
                <span className="contact-email-icon">
                  <Mail size={20} />
                </span>

                <span className="contact-email-details">
                  <strong>Email</strong>
                  <small>Best way to reach me</small>
                  <span>oriyemiesan@gmail.com</span>
                </span>

                <ArrowUpRight size={17} className="contact-arrow" />
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/2349030253269"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-email"
              >
                <span className="contact-email-icon">
                  <MessageCircle size={20} />
                </span>

                <span className="contact-email-details">
                  <strong>WhatsApp</strong>
                  <small>Available for messages</small>
                  <span>+234 903 025 3269</span>
                </span>

                <ArrowUpRight size={17} className="contact-arrow" />
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <p>
            Thoughtfully designed, independently built, and inspired by the
            work of{" "}
            <a
              href="https://brittanychiang.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="verimark-link"
            >
              Brittany Chiang
            </a>
            .
          </p>

          <p>
            Made with{" "}
            <a
              href="https://nextjs.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="verimark-link"
            >
              Next.js
            </a>{" "}
            and{" "}
            <a
              href="https://tailwindcss.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="verimark-link"
            >
              Tailwind CSS
            </a>
            , developed in{" "}
            <a
              href="https://code.visualstudio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="verimark-link"
            >
              Visual Studio Code
            </a>
            , and hosted on{" "}
            <a
              href="https://vercel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="verimark-link"
            >
              Vercel
            </a>
            .
          </p>
        </footer>
      </div>
    </main>
  );
}
