"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  FiMapPin,
  FiStar,
  FiUsers,
  FiShield,
  FiCheck,
  FiMessageSquare,
} from "react-icons/fi";
import { useSession } from "@/lib/auth-client";
import BookingModal from "@/components/BookingModal";

const API = process.env.NEXT_PUBLIC_API_URL;

function DetailsSkeleton() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="skeleton h-80 w-full sm:h-[28rem]" />
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="skeleton h-8 w-2/3" />
          <div className="skeleton h-4 w-1/3" />
          <div className="skeleton h-32 w-full" />
        </div>
        <div className="skeleton h-64 w-full" />
      </div>
    </section>
  );
}

export default function StudioDetails({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const [state, setState] = useState({ id: "", studio: null, notFound: false });
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/studios/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setState({ id, studio: data, notFound: false });
      })
      .catch(() => {
        if (!cancelled) setState({ id, studio: null, notFound: true });
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const loading = state.id !== id;
  const studio = state.studio;

  const handleBook = () => {
    if (!user) {
      toast.error("Please log in to book a workspace.");
      router.push(`/login?redirect=${encodeURIComponent(`/studios/${id}`)}`);
      return;
    }
    if (user.email === studio.ownerEmail) {
      toast.error("You cannot book your own studio.");
      return;
    }
    setShowBooking(true);
  };

  if (loading) return <DetailsSkeleton />;

  if (state.notFound || !studio) {
    return (
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
        <h1 className="text-3xl font-semibold">Studio not found</h1>
        <p className="mt-3 opacity-70">
          This listing may have been removed or the link is incorrect.
        </p>
        <Link href="/studios" className="btn btn-primary mt-8">
          Browse all studios
        </Link>
      </section>
    );
  }

  const images = studio.images?.length ? studio.images : [studio.image];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Gallery */}
      <div className="overflow-hidden rounded-box border border-base-300">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          loop={images.length > 1}
          className="h-72 sm:h-[28rem]"
        >
          {images.map((src) => (
            <SwiperSlide key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={studio.title} className="h-full w-full object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-8 lg:col-span-2">
          <div>
            <span className="badge badge-primary">{studio.category}</span>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{studio.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm opacity-80">
              <span className="flex items-center gap-1">
                <FiMapPin /> {studio.location}
              </span>
              <span className="flex items-center gap-1">
                <FiStar /> {Number(studio.rating || 0).toFixed(1)} rating
              </span>
              <span className="flex items-center gap-1">
                <FiUsers /> Up to {studio.maxCapacity} people
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">About this space</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed opacity-80">
              {studio.overview}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Amenities</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {(studio.amenities || []).map((a) => (
                <li key={a} className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <FiCheck size={14} />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Hosted by</h2>
            <div className="mt-4 flex items-center gap-4 rounded-box border border-base-300 bg-base-200 p-4">
              {studio.ownerImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={studio.ownerImage}
                  alt={studio.ownerName}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-content">
                  {studio.ownerName?.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-semibold">{studio.ownerName}</p>
                <p className="text-sm opacity-70">{studio.ownerEmail}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Reviews</h2>
            <div className="mt-4 flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-200 px-6 py-10 text-center">
              <FiMessageSquare size={28} className="text-primary" />
              <p className="mt-3 font-semibold">No reviews yet</p>
              <p className="mt-1 text-sm opacity-70">
                Reviews from creators will appear here after completed bookings.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: price card */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-box border border-base-300 bg-base-200 p-6">
            <p className="text-3xl font-semibold text-primary">
              ${studio.hourlyRate}
              <span className="text-base font-normal opacity-70"> / hour</span>
            </p>

            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex justify-between">
                <span className="opacity-70">Security deposit</span>
                <span className="font-semibold">${studio.securityDeposit}</span>
              </li>
              <li className="flex justify-between">
                <span className="opacity-70">Max capacity</span>
                <span className="font-semibold">{studio.maxCapacity} people</span>
              </li>
              <li className="flex justify-between">
                <span className="opacity-70">Category</span>
                <span className="font-semibold">{studio.category}</span>
              </li>
            </ul>

            <button onClick={handleBook} className="btn btn-primary mt-6 w-full">
              Book Workspace Now
            </button>

            <p className="mt-4 flex items-center gap-2 text-xs opacity-70">
              <FiShield className="shrink-0" /> Transparent pricing. Your deposit is
              refundable after the session.
            </p>
          </div>
        </aside>
      </div>

      {showBooking && (
        <BookingModal
          studio={studio}
          user={user}
          onClose={() => setShowBooking(false)}
        />
      )}
    </section>
  );
}