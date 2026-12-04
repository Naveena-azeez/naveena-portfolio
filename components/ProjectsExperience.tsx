import { profileData } from "@/data/portfolio";

export default function ProjectsExperience() {
  return (
    <section id="projects" className="space-y-10">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Projects &amp; Experience</h2>
        <p className="text-sm text-neutral-400">
          Selected builds, internships, education, and certifications
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {profileData.projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between rounded-xl border border-neutral-800/90 bg-[#121212] p-5 space-y-4"
          >
            <div className="space-y-2">
              <p className="text-[11px] text-neutral-400">
                {project.context} · {project.period}
              </p>
              <h3 className="text-base font-semibold text-white">{project.title}</h3>
              <p className="text-xs leading-relaxed text-neutral-400">{project.summary}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-neutral-900 px-2 py-0.5 text-[11px] text-neutral-300 border border-neutral-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {profileData.experience.map((exp) => (
          <div
            key={`${exp.role}-${exp.organization}`}
            className="rounded-xl border border-neutral-800/90 bg-[#121212] p-5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-neutral-400">
              <span>{exp.organization}</span>
              <span>{exp.period}</span>
            </div>
            <h3 className="text-base font-semibold text-white">{exp.role}</h3>
            <p className="text-xs leading-relaxed text-neutral-400">{exp.details}</p>
            <p className="text-[11px] text-neutral-500">{exp.location}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-neutral-800/90 bg-[#121212] p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white">Education</h3>
          {profileData.education.map((edu) => (
            <div key={edu.institution} className="space-y-0.5 text-xs">
              <p className="font-medium text-neutral-200">{edu.degree}</p>
              <p className="text-neutral-400">{edu.institution}</p>
              <p className="text-[11px] text-neutral-500">
                {edu.period} · {edu.location}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-neutral-800/90 bg-[#121212] p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white">Certifications</h3>
          <ul className="space-y-2 text-xs text-neutral-300">
            {profileData.certifications.map((cert) => (
              <li key={cert} className="rounded bg-neutral-900 px-3 py-2 border border-neutral-800">
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}