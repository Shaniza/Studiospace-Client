"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function BookingModal({ studio, user, onClose }) {
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [submitting, setSubmitting] = useState(false);

  let hours = 0;
  if (startTime && endTime && endTime > startTime) {
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    hours = (eh * 60 + em - (sh * 60 + sm)) / 60;
  }
  const total = hours * studio.hourlyRate;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (hours <= 0) {
      toast.error("End time must be after start time.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studioId: studio._id,
          date,
          startTime,
          endTime,
          userEmail: user.email,
          userName: user.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed.");

      toast.success("Booking request sent! Status: Pending.");
      onClose();
      router.push("/my-bookings");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="text-2xl font-semibold">Book {studio.title}</h3>
        <p className="mt-1 text-sm opacity-70">${studio.hourlyRate} per hour</p>

        <form onSubmit={handleSubmit} method="post" className="mt-5 space-y-4">
          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Date</span>
            <input
              type="date"
              min={today}
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input input-bordered w-full"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="form-control">
              <span className="mb-1 text-sm font-medium">Start time</span>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="input input-bordered w-full"
              />
            </label>
            <label className="form-control">
              <span className="mb-1 text-sm font-medium">End time</span>
              <input
                type="time"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="input input-bordered w-full"
              />
            </label>
          </div>

          <div className="rounded-box bg-base-200 p-4 text-sm">
            <div className="flex justify-between">
              <span className="opacity-70">Duration</span>
              <span className="font-semibold">{hours > 0 ? `${Number(hours.toFixed(2))} hr` : "-"}</span>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="opacity-70">Studio fee</span>
              <span className="font-semibold">${total.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="opacity-70">Security deposit</span>
              <span className="font-semibold">${studio.securityDeposit}</span>
            </div>
          </div>

          <div className="modal-action">
            <button type="button" className="btn btn-ghost" disabled={submitting} onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" disabled={submitting}>
              {submitting ? <span className="loading loading-spinner" /> : "Confirm request"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={() => !submitting && onClose()} />
    </div>
  );
}