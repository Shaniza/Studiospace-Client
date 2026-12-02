import Link from "next/link";
import { FiAperture, FiInstagram, FiYoutube } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

const categories = [
  "Photo Studios",
  "Sound Stages",
  "Podcast Rooms",
  "Music Suites",
  "Art Workshops",
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2">
            <FiAperture className="text-primary" size={26} />
            <span className="font-display text-xl font-semibold">StudioSpace</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed opacity-75">
            Our mission is to connect creators with inspiring spaces, so great
            ideas never wait for the right room.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/studios" className="hover:text-primary">Explore Studios</Link></li>
            <li><Link href="/how-it-works" className="hover:text-primary">How It Works</Link></li>
            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="mb-4 text-lg font-semibold">Popular Categories</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {categories.map((c) => (
              <li key={c}>
                <Link href={`/studios?category=${encodeURIComponent(c)}`} className="hover:text-primary">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter + social */}
        <div>
          <h4 className="mb-4 text-lg font-semibold">Stay Inspired</h4>
          <div className="join w-full">
            <input
              type="email"
              placeholder="Your email"
              className="input input-bordered join-item w-full"
            />
            <button className="btn btn-primary join-item">Join</button>
          </div>
          <div className="mt-5 flex gap-3">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="btn btn-circle btn-ghost border border-base-300">
              <FaXTwitter size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="btn btn-circle btn-ghost border border-base-300">
              <FiInstagram size={18} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="btn btn-circle btn-ghost border border-base-300">
              <FiYoutube size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-base-300 py-5 text-center text-xs opacity-70">
        © 2026 StudioSpace. All rights reserved. · Terms &amp; Privacy
      </div>
    </footer>
  );
}