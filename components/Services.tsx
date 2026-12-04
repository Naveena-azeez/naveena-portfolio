import { profileData } from "@/data/portfolio";

export default function Services() {
  return (
    <section id="services" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Services</h2>
        <p className="text-sm text-neutral-400">
          Building practical AI, analytics, and responsive web solutions
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profileData.services.map((service) => (
          <div
            key={service.title}
            className="flex flex-col justify-between rounded-xl border border-neutral-800/90 bg-[#121212] p-5"
          >
            <div className="space-y-2.5">
              <h3 className="text-base font-semibold text-white">{service.title}</h3>
              <p className="text-xs leading-relaxed text-neutral-400">{service.description}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-neutral-900 px-2.5 py-1 text-[11px] text-neutral-300 border border-neutral-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}