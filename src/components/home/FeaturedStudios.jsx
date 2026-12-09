"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StudioCard from "@/components/StudioCard";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function FeaturedStudios() {
  const [studios, setStudios] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/studios?limit=6&sort=rating`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setStudios(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setStudios([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">Featured studios</h2>
          <p className="mt-2 opacity-70">Top-rated and freshly listed spaces.</p>
        </div>
        <Link href="/studios" className="btn btn-outline btn-sm">
          View all
        </Link>
      </div>

      {studios === null ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-box border border-base-300 bg-base-200 p-4">
              <div className="skeleton h-44 w-full" />
              <div className="skeleton mt-4 h-5 w-3/4" />
              <div className="skeleton mt-2 h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : studios.length === 0 ? (
        <div className="mt-8 rounded-box border border-dashed border-base-300 bg-base-200 px-6 py-14 text-center">
          <p className="text-xl font-semibold">No studios listed yet</p>
          <Link href="/add-studio" className="btn btn-primary mt-5">
            List a studio
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((s) => (
            <StudioCard key={s._id} studio={s} />
          ))}
        </div>
      )}
    </section>
  );
}