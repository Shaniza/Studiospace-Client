"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { FiCalendar, FiClock, FiMapPin } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";

const API = process.env.NEXT_PUBLIC_API_URL;

const badgeClass = {
  Pending: "badge-warning",
  Confirmed: "badge-success",
  Completed: "badge-info",
  Cancelled: "badge-error",
};

function RowSkeleton() {
  return (
    <div className="rounded-box border border-base-300 bg-base-200 p-4">
      <div className="skeleton h-24 w-full" />
    </div>
  );
}

export default function MyBookingsPage() {
  const { data: session } = useSession();
  const email = session?.user?.email;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toCancel, setToCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;
    fetch(`${API}/bookings?userEmail=${encodeURIComponent(email)}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setBookings(data);
      })
      .catch(() => toast.error("Could not load your bookings."))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [email]);

  const confirmCancel = async () => {
    setCancelling(true);
    try {
      const res = await fetch(`${API}/bookings/${toCancel._id}/cancel`, {
        method: "PATCH",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not cancel.");
      setBookings((prev) =>
        prev.map((b) => (b._id === toCancel._id ? { ...b, status: "Cancelled" } : b))
      );
      toast.success("Booking cancelled.");
      setToCancel(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">My bookings</h1>
      <p className="mt-2 opacity-70">Track your studio reservations.</p>

      {loading ? (
        <div className="mt-8 space-y-4">
          {[1, 2, 3].map((n) => (
            <RowSkeleton key={n} />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-200 px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold">No bookings yet</h2>
          <p className="mt-2 max-w-md opacity-70">
            When you reserve a studio, it will show up here.
          </p>
          <Link href="/studios" className="btn btn-primary mt-6">
            Explore studios
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {bookings.map((b) => (
            <article
              key={b._id}
              className="flex flex-col gap-4 rounded-box border border-base-300 bg-base-200 p-4 sm:flex-row sm:items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.studioImage} alt={b.studioTitle} className="h-28 w-full rounded-xl object-cover sm:w-40" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-semibold">{b.studioTitle}</h3>
                  <span className={`badge ${badgeClass[b.status] || "badge-ghost"}`}>{b.status}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm opacity-80">
                  <span className="flex items-center gap-1"><FiCalendar /> {b.date}</span>
                  <span className="flex items-center gap-1"><FiClock /> {b.startTime} - {b.endTime} ({Number(b.hours).toFixed(1)} hr)</span>
                  <span className="flex items-center gap-1"><FiMapPin /> {b.studioLocation}</span>
                </div>
                <p className="mt-2 font-semibold text-primary">Total: ${b.totalPrice}</p>
              </div>
              {b.status === "Pending" && (
                <button
                  onClick={() => setToCancel(b)}
                  className="btn btn-sm border-error text-error hover:bg-error hover:text-error-content"
                >
                  Cancel Booking
                </button>
              )}
            </article>
          ))}
        </div>
      )}

      {toCancel && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-xl font-semibold">Cancel this booking?</h3>
            <p className="mt-3 opacity-80">
              Your request for <span className="font-semibold">{toCancel.studioTitle}</span> on{" "}
              {toCancel.date} will be cancelled.
            </p>
            <div className="modal-action">
              <button className="btn btn-ghost" disabled={cancelling} onClick={() => setToCancel(null)}>
                Keep booking
              </button>
              <button className="btn btn-error" disabled={cancelling} onClick={confirmCancel}>
                {cancelling ? <span className="loading loading-spinner" /> : "Yes, cancel"}
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => !cancelling && setToCancel(null)} />
        </div>
      )}
    </section>
  );
}