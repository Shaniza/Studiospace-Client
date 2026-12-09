import Link from "next/link";
import { FiCamera, FiFilm, FiMic, FiMusic, FiEdit3 } from "react-icons/fi";

const cats = [
  { name: "Photo Studio", label: "Photo Studios", icon: FiCamera },
  { name: "Sound Stage", label: "Sound Stages", icon: FiFilm },
  { name: "Podcast Room", label: "Podcast Rooms", icon: FiMic },
  { name: "Music Suite", label: "Music Suites", icon: FiMusic },
  { name: "Art Workshop", label: "Art Workshops", icon: FiEdit3 },
];

export default function Categories() {
  return (
    <section className="bg-base-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl font-semibold sm:text-4xl">Browse by category</h2>
        <p className="mt-2 opacity-70">Pick the kind of space you need.</p>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {cats.map(({ name, label, icon: Icon }) => (
            <Link
              key={name}
              href={`/studios?category=${encodeURIComponent(name)}`}
              className="flex h-full flex-col items-center rounded-box border border-base-300 bg-base-100 p-6 text-center transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Icon size={26} />
              </span>
              <span className="mt-4 font-semibold">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}