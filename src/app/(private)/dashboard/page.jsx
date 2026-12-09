"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiHome, FiCalendar, FiInbox, FiPlus } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function DashboardPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const email = user?.email;

  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;
    const q = encodeURIComponent(email);

    Promise.all([
      fetch(`${API}/studios?ownerEmail=${q}`).then((r) => r.json()),
      fetch(`${API}/bookings?userEmail=${q}`).then((r) => r.json()),
      fetch(`${API}/bookings?ownerEmail=${q}`).then((r) => r.json()),
    ])
      .then(([studios, mine, requests]) => {
        if (cancelled) return;
        setStats({
          listings: studios.length,
          bookings: mine.length,
          requests: requests.length,
          pending: requests.filter((b) => b.status === "Pending").length,
        });
      })
      .catch(() => {
        if (!cancelled) setStats({ listings: 0, bookings: 0, requests: 0, pending: 0 });
      });

    return () => {
      cancelled = true;
    };
  }, [email]);

  const cards = [
    { icon: FiHome, label: "My listings", value: stats?.listings, href: "/my-listings" },
    { icon: FiCalendar, label: "My bookings", value: stats?.bookings, href: "/my-bookings" },
    { icon: FiInbox, label: "Booking requests", value: stats?.requests, href: "/booking-requests" },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Welcome, {user?.name}</h1>
      <p className="mt-2 opacity-70">Here is a quick overview of your activity.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {cards.map(({ icon: Icon, label, value, href }) => (
          <Link
            key={label}
            href={href}
            className="h-full rounded-box border border-base-300 bg-base-200 p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Icon size={22} />
            </span>
            <p className="mt-4 text-sm opacity-70">{label}</p>
            {stats ? (
              <p className="text-3xl font-semibold">{value}</p>
            ) : (
              <div className="skeleton mt-1 h-9 w-16" />
            )}
          </Link>
        ))}
      </div>

      {stats?.pending > 0 && (
        <div className="mt-6 rounded-box border border-warning/40 bg-warning/10 p-4 text-sm">
          You have <span className="font-semibold">{stats.pending}</span> pending booking
          request(s).{" "}
          <Link href="/booking-requests" className="font-semibold text-primary">
            Review now
          </Link>
        </div>
      )}

      <Link href="/add-studio" className="btn btn-primary mt-8">
        <FiPlus /> Add new studio
      </Link>
    </section>
  );
}