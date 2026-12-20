import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const projects = [
  {
    year: "2025",
    name: "Ayhomes",
    madeAt: "Ayhomes Investment Limited",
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
    link: "https://www.ayhomes.ng/",
  },
  {
    year: "2026",
    name: "VeriMark",
    madeAt: "Personal",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Better Auth",
      "Resend",
      "REST APIs",
    ],
    link: "https://veri-mark-six.vercel.app/",
  },
  {
    year: "2026",
    name: "Doka",
    madeAt: "Personal",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Resend",
    ],
    link: "https://doka-lilac.vercel.app/",
  },
  {
    year: "2026",
    name: "Invoice Application",
    madeAt: "Personal",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
    ],
    link: "https://invoice-app-blond-kappa.vercel.app/",
  },
];

export default function ArchivePage() {
  return (
    <main className="archive-page">
      <div className="archive-container">
        <Link href="/" className="archive-back">
          <ArrowLeft size={17} />
          <span>Esan Oriyemi Faith</span>
        </Link>

        <header className="archive-header">
          <h1>All Projects</h1>
        </header>

        <div className="archive-table-wrapper">
          <table className="archive-table">
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Project</th>
                <th scope="col">Made at</th>
                <th scope="col">Built with</th>
                <th scope="col">Link</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((project) => (
                <tr key={project.name}>
                  <td className="archive-year-cell">
                    <span className="archive-year">
                      {project.year}
                    </span>
                  </td>

                  <td className="archive-project-cell">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="archive-project-link"
                    >
                      {project.name}
                      <ArrowUpRight
                        size={17}
                        className="archive-project-icon"
                      />
                    </a>
                  </td>

                  <td className="archive-made-at">
                    {project.madeAt}
                  </td>

                  <td className="archive-technologies">
                    <div className="archive-tech-list">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="archive-tech-tag"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="archive-link-cell">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="archive-external-link"
                    >
                      {new URL(project.link).hostname.replace(/^www\./, "")}
                      <ArrowUpRight size={15} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="archive-footer">
          <p>
            More projects will be added as I continue building.
          </p>

          <Link href="/" className="archive-home-link">
            Back to homepage
            <ArrowUpRight size={15} />
          </Link>
        </footer>
      </div>
    </main>
  );
}