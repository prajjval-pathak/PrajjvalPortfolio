import React, { useEffect } from "react";
import { portfolioData } from "../data/portfolioData";
import { X, ExternalLink, Download } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { personal, education, resume } = portfolioData;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy-darkest/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div
        className="relative w-full max-w-4xl h-[90vh] bg-[#0c1b33] border border-teal/30 rounded-xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-navy-light/60 bg-navy/95 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal"></span>
            </span>
            <h3 className="font-mono text-xs sm:text-sm font-semibold text-slate-lightest uppercase tracking-wider truncate">
              {personal.name} — Resume
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={personal.resumeDownloadUrl}
              target="_blank"
              rel="noreferrer noopener"
              download="Prajjval_Pathak_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-medium bg-teal text-navy-darkest hover:bg-teal/90 transition-colors"
              title="Download Resume PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-medium text-teal border border-teal/40 hover:bg-teal/10 transition-colors"
              title="Open in Google Drive"
            >
              <span className="hidden sm:inline">Open in Drive</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-navy-light text-slate-light hover:text-teal transition-colors"
              title="Close modal"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Structured HTML Resume */}
        <div className="flex-1 overflow-y-auto bg-[#091529] p-4 sm:p-8">
          <article className="mx-auto max-w-[780px] bg-[#0f213d] border border-navy-light/70 rounded-lg shadow-xl px-6 sm:px-10 py-8 sm:py-10 text-slate-light">
            {/* Resume Header */}
            <header className="text-center pb-5 border-b border-navy-light/80">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-wide text-slate-lightest uppercase">
                {personal.name}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-light">
                {personal.phone} <span className="text-teal mx-1">◇</span>{" "}
                {resume.location}
              </p>
              <nav className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm text-teal">
                <a
                  href={personal.social.email}
                  className="hover:underline underline-offset-4"
                >
                  {personal.email}
                </a>
                <span className="text-slate-muted">—</span>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:underline underline-offset-4"
                >
                  LinkedIn
                </a>
                <span className="text-slate-muted">—</span>
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:underline underline-offset-4"
                >
                  GitHub
                </a>
                <span className="text-slate-muted">—</span>
                <a
                  href={personal.social.leetcode}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:underline underline-offset-4"
                >
                  LeetCode
                </a>
              </nav>
            </header>

            {/* Skills */}
            <section className="mt-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal border-b border-navy-light/80 pb-1.5 mb-3">
                Skills
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-y-1.5 gap-x-4 text-xs sm:text-[13.5px] leading-relaxed">
                {resume.skills.map((skill) => (
                  <React.Fragment key={skill.label}>
                    <dt className="font-semibold text-slate-lightest">
                      {skill.label}
                    </dt>
                    <dd className="text-slate-light">{skill.value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </section>

            {/* Experience */}
            <section className="mt-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal border-b border-navy-light/80 pb-1.5 mb-4">
                Experience
              </h2>
              <div className="space-y-6">
                {resume.experiences.map((exp) => (
                  <div key={exp.company}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                      <h3 className="text-sm sm:text-[15px] font-semibold text-slate-lightest">
                        {exp.company}
                      </h3>
                      <span className="font-mono text-xs text-slate-light/80 shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] italic text-slate-light/90 mt-0.5">
                      {exp.role}, {exp.location}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 list-disc list-outside pl-5 text-xs sm:text-[13.5px] leading-relaxed text-slate-light">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mt-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal border-b border-navy-light/80 pb-1.5 mb-4">
                Projects
              </h2>
              <div className="space-y-6">
                {resume.projects.map((project) => (
                  <div key={project.title}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="text-sm sm:text-[15px] font-semibold text-slate-lightest">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 font-mono text-xs text-teal shrink-0">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="hover:underline underline-offset-4"
                        >
                          Live
                        </a>
                        <span className="text-slate-muted">—</span>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="hover:underline underline-offset-4"
                        >
                          Source
                        </a>
                      </div>
                    </div>
                    <ul className="mt-2 space-y-1.5 list-disc list-outside pl-5 text-xs sm:text-[13.5px] leading-relaxed text-slate-light">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mt-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal border-b border-navy-light/80 pb-1.5 mb-3">
                Education
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5"
                  >
                    <div>
                      <h3 className="text-xs sm:text-[14px] font-semibold text-slate-lightest">
                        {edu.degree}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-light">
                        {edu.institution}
                        {edu.institution.includes("Indore")
                          ? ""
                          : `, ${edu.location.split(",")[0]}`}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-light/80 shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section className="mt-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal border-b border-navy-light/80 pb-1.5 mb-3">
                Certifications
              </h2>
              <ul className="space-y-1 list-disc list-outside pl-5 text-xs sm:text-[13.5px] text-slate-light">
                {resume.certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
