import { FiShield, FiUserCheck, FiTool, FiHeadphones } from "react-icons/fi";

const items = [
  { icon: FiShield, title: "Liability protection", text: "Clear deposits and booking records protect hosts and guests." },
  { icon: FiUserCheck, title: "Verified profiles", text: "Every host and creator signs in with an authenticated account." },
  { icon: FiTool, title: "Equipment safety", text: "Hosts list gear and rules up front, so there are no surprises." },
  { icon: FiHeadphones, title: "24/7 host support", text: "Help is available whenever a session needs it." },
];

export default function HostGuarantee() {
  return (
    <section className="bg-base-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl font-semibold sm:text-4xl">Host guarantee and creator support</h2>
        <p className="mt-2 opacity-70">Book and host with confidence.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="h-full rounded-box border border-base-300 bg-base-100 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm opacity-75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}