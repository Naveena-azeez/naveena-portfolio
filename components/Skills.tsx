import { profileData } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Skills</h2>
        <p className="text-sm text-neutral-400">
          Technical stack and tools from coursework, internships, and projects
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profileData.skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-neutral-800/90 bg-[#121212] p-5 space-y-4"
          >
            <h3 className="text-sm font-semibold text-white">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded bg-neutral-900 px-2.5 py-1 text-[11px] text-neutral-300 border border-neutral-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}