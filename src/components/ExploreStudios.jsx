"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { FiSearch, FiX } from "react-icons/fi";
import StudioCard from "@/components/StudioCard";

const API = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  "Photo Studio",
  "Sound Stage",
  "Podcast Room",
  "Music Suite",
  "Art Workshop",
];

function CardSkeleton() {
  return (
    <div className="rounded-box border border-base-300 bg-base-200 p-4">
      <div className="skeleton h-44 w-full" />
      <div className="skeleton mt-4 h-5 w-3/4" />
      <div className="skeleton mt-2 h-4 w-1/2" />
      <div className="skeleton mt-4 h-9 w-full" />
    </div>
  );
}

export default function ExploreStudios() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // category URL থেকে আসে (Home/Footer থেকে ক্লিক করলেও কাজ করবে)
  const category = searchParams.get("category") || "";

  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [sort, setSort] = useState("newest");
  const [result, setResult] = useState({ key: "", data: [] });

  // টাইপ থামার ০.৪ সেকেন্ড পর সার্চ চলবে
  useEffect(() => {
    const t = setTimeout(() => setDebounced(search.trim()), 400);
    return () => clearTimeout(t);
  }, [search]);

  const key = `${category}|${debounced}|${sort}`;
  const loading = result.key !== key;

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (debounced) params.set("search", debounced);
    if (sort === "rating") params.set("sort", "rating");

    fetch(`${API}/studios?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setResult({ key, data });
      })
      .catch(() => {
        if (cancelled) return;
        toast.error("Could not load studios. Please try again.");
        setResult({ key, data: [] });
      });

    return () => {
      cancelled = true;
    };
  }, [key, category, debounced, sort]);

  const setCategory = (value) => {
    router.replace(value ? `${pathname}?category=${encodeURIComponent(value)}` : pathname, {
      scroll: false,
    });
  };

  const clearFilters = () => {
    setSearch("");
    setDebounced("");
    setSort("newest");
    router.replace(pathname, { scroll: false });
  };

  const studios = result.data;
  const hasFilters = category || debounced;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Explore studios</h1>
      <p className="mt-2 opacity-70">
        Find the right space for your next shoot, recording or workshop.
      </p>

      {/* Search + sort */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label className="input input-bordered flex flex-1 items-center gap-2">
          <FiSearch className="opacity-60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by studio name or location"
            className="grow"
          />
          {search && (
            <button type="button" aria-label="Clear search" onClick={() => setSearch("")}>
              <FiX />
            </button>
          )}
        </label>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="select select-bordered sm:w-48"
        >
          <option value="newest">Newest first</option>
          <option value="rating">Top rated</option>
        </select>
      </div>

      {/* Category chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory("")}
          className={`btn btn-sm rounded-full ${!category ? "btn-primary" : "btn-outline"}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`btn btn-sm rounded-full ${category === c ? "btn-primary" : "btn-outline"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <CardSkeleton key={n} />
          ))}
        </div>
      ) : studios.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-200 px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold">No studios found</h2>
          <p className="mt-2 max-w-md opacity-70">
            {hasFilters
              ? "Nothing matches your search. Try a different keyword or category."
              : "No studios have been listed yet. Be the first to share your space."}
          </p>
          {hasFilters ? (
            <button onClick={clearFilters} className="btn btn-primary mt-6">
              Clear filters
            </button>
          ) : (
            <Link href="/add-studio" className="btn btn-primary mt-6">
              List a studio
            </Link>
          )}
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm opacity-70">{studios.length} studio(s) found</p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studios.map((s) => (
              <StudioCard key={s._id} studio={s} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}