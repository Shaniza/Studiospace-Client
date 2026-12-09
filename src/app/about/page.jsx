import Link from "next/link";
import { FiHeart, FiShield, FiUsers } from "react-icons/fi";

export const metadata = { title: "About Us | StudioSpace" };

const values = [
  { icon: FiUsers, title: "Creators first", text: "We build for photographers, filmmakers, podcasters and musicians who need the right room at the right time." },
  { icon: FiShield, title: "Trust and clarity", text: "Transparent pricing, deposits and booking records keep hosts and guests on the same page." },
  { icon: FiHeart, title: "Spaces with character", text: "Every listing is hosted by a real person who cares about how their space is used." },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">About StudioSpace</h1>
      <p className="mt-4 max-w-3xl leading-relaxed opacity-80">
        StudioSpace is a peer-to-peer marketplace where studio owners share their creative
        spaces and creators book them by the hour. From photography cyc walls and podcast
        lounges to music suites and art workshops, our goal is to make great spaces easy
        to find and simple to reserve.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="h-full rounded-box border border-base-300 bg-base-200 p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20 text-secondary">
              <Icon size={22} />
            </span>
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-75">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/studios" className="btn btn-primary">Find your studio</Link>
      </div>
    </section>
  );
}