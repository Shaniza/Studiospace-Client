import Link from "next/link";
import { FiAperture } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 -z-10 rounded-full bg-primary/15 blur-2xl" />
        <FiAperture className="text-primary" size={110} strokeWidth={1.2} />
      </div>
      <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
        Error 404
      </p>
      <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
        This shot is out of frame
      </h1>
      <p className="mt-4 opacity-75">
        The page you are looking for has moved, or never existed. Let us get you
        back to the studio.
      </p>
      <Link href="/" className="btn btn-primary mt-8">Return to Home</Link>
    </section>
  );
}