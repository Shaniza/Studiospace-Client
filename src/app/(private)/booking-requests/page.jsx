"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

const API = process.env.NEXT_PUBLIC_API_URL;

const badgeClass = {
  Pending: "badge-warning",
  Confirmed: "badge-success",
  Completed: "badge-info",
  Cancelled: "badge-error",
};

export default function BookingRequestsPage() {
  const { data: session } = useSession();
  const email = session?.user?.email;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;
    fetch(`${API}/bookings?ownerEmail=${encodeURIComponent(email)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setBookings(data);
      })
      .catch(() => toast.error("Could not load booking requests."))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [email]);

  const changeStatus = async (id, status) => {
    try {
      const res = await fetch(`${API}/bookings/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status } : b)));
      toast.success(`Booking marked as ${status}.`);
    } catch {
      toast.error("Could not update the booking.");
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Booking requests</h1>
      <p className="mt-2 opacity-70">Reservations made on your studios.</p>

      {loading ? (
        <div className="skeleton mt-8 h-40 w-full" />
      ) : bookings.length === 0 ? (
        <div className="mt-10 rounded-box border border-dashed border-base-300 bg-base-200 px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold">No requests yet</h2>
          <p className="mt-2 opacity-70">Requests for your studios will appear here.</p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-box border border-base-300">
          <table className="table">
            <thead>
              <tr>
                <th>Studio</th>
                <th>Guest</th>
                <th>When</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td className="font-semibold">{b.studioTitle}</td>
                  <td>{b.userName}<br /><span className="text-xs opacity-60">{b.userEmail}</span></td>
                  <td>{b.date}<br /><span className="text-xs opacity-60">{b.startTime} - {b.endTime}</span></td>
                  <td>${b.totalPrice}</td>
                  <td><span className={`badge ${badgeClass[b.status]}`}>{b.status}</span></td>
                  <td className="space-x-2">
                    {b.status === "Pending" && (
                      <>
                        <button onClick={() => changeStatus(b._id, "Confirmed")} className="btn btn-success btn-xs">Confirm</button>
                        <button onClick={() => changeStatus(b._id, "Cancelled")} className="btn btn-error btn-outline btn-xs">Reject</button>
                      </>
                    )}
                    {b.status === "Confirmed" && (
                      <button onClick={() => changeStatus(b._id, "Completed")} className="btn btn-info btn-xs">Mark completed</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}