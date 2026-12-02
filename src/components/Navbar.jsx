"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import { FiSun, FiMoon, FiMenu, FiX, FiAperture } from "react-icons/fi";

const links = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  // এখনকার জন্য নকল; Auth ধাপে আসল ইউজার বসবে
  const user = null;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <FiAperture className="text-primary" size={26} />
          <span className="font-display text-xl font-semibold">StudioSpace</span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm transition ${
                isActive(l.href)
                  ? "bg-primary/15 font-semibold text-primary"
                  : "hover:bg-base-200"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            className="btn btn-ghost btn-circle"
            onClick={() =>
              setTheme(theme === "studiodark" ? "studiolight" : "studiodark")
            }
          >
            <FiSun className="hidden [[data-theme=studiodark]_&]:block" size={20} />
            <FiMoon className="block [[data-theme=studiodark]_&]:hidden" size={20} />
          </button>

          {!user ? (
            <div className="hidden gap-2 sm:flex">
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          ) : null}

          <button
            className="btn btn-ghost btn-circle lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-base-300 bg-base-100 px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 ${
                  isActive(l.href) ? "bg-primary/15 font-semibold text-primary" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            {!user && (
              <div className="mt-2 flex gap-2">
                <Link href="/login" className="btn btn-outline flex-1" onClick={() => setOpen(false)}>Login</Link>
                <Link href="/register" className="btn btn-primary flex-1" onClick={() => setOpen(false)}>Register</Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}