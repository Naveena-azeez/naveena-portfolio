import { profileData } from "@/data/portfolio";

export default function ContactFooter() {
  return (
    <footer
      id="contact"
      className="rounded-2xl border border-neutral-800 bg-[#121212] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-white">Get in Touch</h2>
        <p className="text-xs text-neutral-400">
          {profileData.location} · {profileData.phone} · {profileData.email}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href={`mailto:${profileData.email}`}
          className="rounded-md bg-white px-4 py-2 text-xs font-medium text-black hover:bg-neutral-200 transition-colors"
        >
          Send Email
        </a>
        <a
          href={profileData.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-neutral-700 px-4 py-2 text-xs font-medium text-white hover:border-neutral-500 transition-colors"
        >
          LinkedIn Profile
        </a>
      </div>
    </footer>
  );
}