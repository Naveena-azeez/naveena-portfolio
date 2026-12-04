import Link from "next/link";
import { profileData } from "@/data/portfolio";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-900 bg-[#070707]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="#home"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-700 text-xs font-semibold uppercase tracking-wider text-white"
        >
          {profileData.brandInitials}
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-neutral-400 md:flex">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        </nav>

        <a
          href="#contact"
          className="rounded-md bg-white px-4 py-2 text-xs font-medium text-black hover:bg-neutral-200 transition-colors"
        >
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}