"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { FiEdit2, FiTrash2, FiPlus, FiMapPin, FiStar } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";

const API = process.env.NEXT_PUBLIC_API_URL;

function CardSkeleton() {
  return (
    <div className="rounded-box border border-base-300 bg-base-200 p-4">
      <div className="skeleton h-44 w-full" />
      <div className="skeleton mt-4 h-5 w-3/4" />
      <div className="skeleton mt-2 h-4 w-1/2" />
      <div className="skeleton mt-4 h-10 w-full" />
    </div>
  );
}

export default function MyListingsPage() {
  const { data: session } = useSession();
  const email = session?.user?.email;

  const [studios, setStudios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;

    fetch(`${API}/studios?ownerEmail=${encodeURIComponent(email)}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setStudios(data);
      })
      .catch(() => toast.error("Could not load your listings."))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [email]);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`${API}/studios/${toDelete._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();
      setStudios((prev) => prev.filter((s) => s._id !== toDelete._id));
      toast.success("Studio deleted successfully.");
      setToDelete(null);
    } catch {
      toast.error("Failed to delete the studio. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">My studio listings</h1>
          <p className="mt-2 opacity-70">Manage the spaces you host on StudioSpace.</p>
        </div>
        <Link href="/add-studio" className="btn btn-primary">
          <FiPlus /> Add new studio
        </Link>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <CardSkeleton key={n} />
          ))}
        </div>
      ) : studios.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-200 px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold">No listings yet</h2>
          <p className="mt-2 max-w-md opacity-70">
            You have not listed any studio. Share your first space with creators today.
          </p>
          <Link href="/add-studio" className="btn btn-primary mt-6">
            List your first studio
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((s) => (
            <article
              key={s._id}
              className="flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-200"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt={s.title} className="h-48 w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <span className="badge badge-primary badge-outline">{s.category}</span>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm opacity-70">
                  <FiMapPin /> {s.location}
                </p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="font-semibold text-primary">${s.hourlyRate} / hr</span>
                  <span className="flex items-center gap-1">
                    <FiStar /> {s.rating || 0}
                  </span>
                </div>

                <div className="mt-auto flex gap-2 pt-5">
                  <Link href={`/studios/edit/${s._id}`} className="btn btn-outline btn-sm flex-1">
                    <FiEdit2 /> Update
                  </Link>
                  <button
                    onClick={() => setToDelete(s)}
                    className="btn btn-sm flex-1 border-error text-error hover:bg-error hover:text-error-content"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      {toDelete && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-xl font-semibold">Delete this studio?</h3>
            <p className="mt-3 opacity-80">
              <span className="font-semibold">{toDelete.title}</span> will be removed
              permanently. This action cannot be undone.
            </p>
            <div className="modal-action">
              <button className="btn btn-ghost" disabled={deleting} onClick={() => setToDelete(null)}>
                Cancel
              </button>
              <button className="btn btn-error" disabled={deleting} onClick={confirmDelete}>
                {deleting ? <span className="loading loading-spinner" /> : "Yes, delete"}
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => !deleting && setToDelete(null)} />
        </div>
      )}
    </section>
  );
}