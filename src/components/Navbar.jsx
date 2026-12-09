"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import { FiSun, FiMoon, FiMenu, FiX, FiAperture } from "react-icons/fi";
import { toast } from "sonner";
import { useSession, signOut } from "@/lib/auth-client";

const links = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const { data: session, isPending } = useSession();
  const user = session?.user;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = async () => {
  setOpen(false);
  await signOut({
    fetchOptions: {
      onSuccess: () => {
        toast.success("Logged out successfully.");
        window.location.href = "/";
      },
    },
  });
};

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

          {isPending ? (
            <div className="skeleton h-10 w-10 rounded-full" />
          ) : !user ? (
            <div className="hidden gap-2 sm:flex">
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          ) : (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.image} alt={user.name} referrerPolicy="no-referrer" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary text-primary-content">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu dropdown-content z-50 mt-3 w-60 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
              >
                <li className="menu-title px-3 py-2 text-base-content">{user.name}</li>
                <li><Link href="/dashboard">Dashboard</Link></li>
                <li><Link href="/add-studio">Add New Studio</Link></li>
                <li><Link href="/my-listings">My Studio Listings</Link></li>
                <li><Link href="/my-bookings">My Bookings</Link></li>
                <li><Link href="/booking-requests">Booking Requests</Link></li>
                <li><button onClick={handleLogout} className="text-error">Logout</button></li>
              </ul>
            </div>
          )}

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

            {!isPending && !user && (
              <div className="mt-2 flex gap-2">
                <Link href="/login" className="btn btn-outline flex-1" onClick={() => setOpen(false)}>Login</Link>
                <Link href="/register" className="btn btn-primary flex-1" onClick={() => setOpen(false)}>Register</Link>
              </div>
            )}

            {user && (
              <div className="mt-2 flex flex-col gap-1 border-t border-base-300 pt-2">
                <Link href="/add-studio" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3">Add New Studio</Link>
                <Link href="/my-listings" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3">My Studio Listings</Link>
                <Link href="/my-bookings" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3">My Bookings</Link>
                <Link href="/booking-requests" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3">Booking Requests</Link>
                <button onClick={handleLogout} className="rounded-xl px-4 py-3 text-left text-error">Logout</button>
              </div>
            )}
          </nav>
        </div>
      )}
          </header>
  );
}