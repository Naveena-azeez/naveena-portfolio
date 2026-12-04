import Image from "next/image";
import { profileData } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-12 md:py-24">
      <div className="md:col-span-7 space-y-5">
        <p className="text-sm text-neutral-400">{profileData.greeting}</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.1]">
          {profileData.roleLines[0]}
          <span className="block">{profileData.roleLines[1]}</span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          {profileData.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="/Naveena_CV.pdf"
            download
            className="rounded-md border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white hover:border-neutral-500 transition-colors"
          >
            Download CV
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-neutral-800 px-3.5 py-2.5 text-xs font-medium text-neutral-300 hover:border-neutral-600 hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="rounded-md border border-neutral-800 px-3.5 py-2.5 text-xs font-medium text-neutral-300 hover:border-neutral-600 hover:text-white transition-colors"
          >
            Email
          </a>
        </div>
      </div>

      <div className="md:col-span-5 flex justify-center md:justify-end">
        <div className="relative h-72 w-64 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 sm:h-80 sm:w-72">
          <Image
            src="/avatar.jpg"
            alt={profileData.greeting}
            fill
            className="object-cover grayscale contrast-125"
            priority
          />
        </div>
      </div>
    </section>
  );
}