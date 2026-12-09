import Link from "next/link";
import { FiSearch, FiClock, FiCheckCircle, FiVideo } from "react-icons/fi";

export const metadata = { title: "How It Works | StudioSpace" };

const steps = [
  { icon: FiSearch, title: "Discover Spaces", text: "Browse studios by category or search by name and location. Every listing shows photos, amenities, capacity and a clear hourly rate." },
  { icon: FiClock, title: "Select Shoot Hours", text: "Choose your date and start and end time. The price is calculated for you before you confirm, including the refundable security deposit." },
  { icon: FiCheckCircle, title: "Book Instantly", text: "Send your request in one step. The host confirms it, and you can follow the status from Pending to Confirmed in My Bookings." },
  { icon: FiVideo, title: "Create & Produce", text: "Arrive, set up and focus on the work. After the session the host marks the booking as completed." },
];

export default function HowItWorksPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">How StudioSpace works</h1>
      <p className="mt-2 max-w-2xl opacity-70">
        Whether you are booking a space or hosting one, the process is simple and transparent.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="h-full rounded-box border border-base-300 bg-base-200 p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-content">
                <Icon size={22} />
              </span>
              <span className="text-3xl font-semibold opacity-20">0{i + 1}</span>
            </div>
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-75">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-box border border-base-300 bg-base-200 p-8 text-center">
        <h2 className="text-2xl font-semibold">Have a space to share?</h2>
        <p className="mt-2 opacity-70">List your studio and start receiving booking requests.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/studios" className="btn btn-primary">Explore Studios</Link>
          <Link href="/add-studio" className="btn btn-outline">Host Your Space</Link>
        </div>
      </div>
    </section>
  );
}