import { profileData } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="space-y-8">
      <div className="mx-auto max-w-3xl text-center space-y-4">
        <h2 className="text-3xl font-bold text-white">About Me</h2>
        <p className="text-sm leading-relaxed text-neutral-400">
          {profileData.about.summary}
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-center text-sm font-semibold text-neutral-200">My Approach</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {profileData.about.approach.map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-3 rounded-xl border border-neutral-800/90 bg-[#121212] px-4 py-3.5"
            >
              <span className="rounded bg-neutral-900 px-2 py-1 text-xs font-mono text-neutral-300">
                {item.step}
              </span>
              <span className="text-xs font-medium text-neutral-200">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-2 text-center">
        {profileData.about.stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <div className="text-2xl font-bold text-white sm:text-3xl">{stat.value}+</div>
            <div className="text-xs text-neutral-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}