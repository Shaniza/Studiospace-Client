import Link from "next/link";
import { FiMapPin, FiStar } from "react-icons/fi";

export default function StudioCard({ studio }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-200 transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={studio.image} alt={studio.title} className="h-48 w-full object-cover" />
        <span className="badge badge-primary absolute left-3 top-3">{studio.category}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-xl font-semibold">{studio.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm opacity-70">
          <FiMapPin className="shrink-0" />
          <span className="line-clamp-1">{studio.location}</span>
        </p>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-primary">${studio.hourlyRate} / hr</span>
          <span className="flex items-center gap-1 rounded-full bg-accent/30 px-2 py-0.5">
            <FiStar size={14} /> {Number(studio.rating || 0).toFixed(1)}
          </span>
        </div>

        <Link href={`/studios/${studio._id}`} className="btn btn-primary btn-sm mt-auto w-full">
          View Details
        </Link>
      </div>
    </article>
  );
}