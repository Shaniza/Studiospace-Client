import { FiSearch, FiClock, FiCheckCircle, FiVideo } from "react-icons/fi";

const steps = [
  { icon: FiSearch, title: "Discover Spaces", text: "Search and filter studios by category and location." },
  { icon: FiClock, title: "Select Shoot Hours", text: "Pick your date and time with clear hourly pricing." },
  { icon: FiCheckCircle, title: "Book Instantly", text: "Send your request and track it from My Bookings." },
  { icon: FiVideo, title: "Create & Produce", text: "Show up, set up and make something great." },
];

export default function HowBookingWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h2 className="text-3xl font-semibold sm:text-4xl">How booking works</h2>
      <p className="mt-2 opacity-70">From idea to the studio in four steps.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="h-full rounded-box border border-base-300 bg-base-200 p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-content">
                <Icon size={22} />
              </span>
              <span className="text-3xl font-semibold opacity-20">0{i + 1}</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm opacity-75">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}