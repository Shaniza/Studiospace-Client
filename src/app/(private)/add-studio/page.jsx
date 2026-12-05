"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

const categories = [
  "Photo Studio",
  "Sound Stage",
  "Podcast Room",
  "Music Suite",
  "Art Workshop",
];

const amenityOptions = [
  "Wi-Fi",
  "Air Conditioning",
  "Lighting Kit",
  "Backdrops",
  "Soundproofing",
  "Green Screen",
  "Parking",
  "Changing Room",
  "Kitchenette",
  "Microphones",
];

async function uploadToImgbb(file) {
  const body = new FormData();
  body.append("image", file);
  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
    { method: "POST", body }
  );
  const json = await res.json();
  if (!json.success) throw new Error("Image upload failed");
  return json.data.url;
}

export default function AddStudioPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const [files, setFiles] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const toggleAmenity = (a) =>
    setAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files).slice(0, 4);
    setFiles(picked);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (files.length === 0) {
      toast.error("Please choose at least one image.");
      return;
    }
    if (amenities.length === 0) {
      toast.error("Please select at least one amenity.");
      return;
    }

    setSubmitting(true);
    try {
      const images = await Promise.all(files.map(uploadToImgbb));

      const studio = {
        title: form.title.value.trim(),
        category: form.category.value,
        hourlyRate: form.hourlyRate.value,
        securityDeposit: form.securityDeposit.value,
        maxCapacity: form.maxCapacity.value,
        location: form.location.value.trim(),
        image: images[0],
        images,
        amenities,
        overview: form.overview.value.trim(),
        ownerName: user.name,
        ownerEmail: user.email,
        ownerImage: user.image || "",
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/studios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studio),
      });
      if (!res.ok) throw new Error("Server rejected the request");

      toast.success("Studio listed successfully!");
      router.push("/my-listings");
    } catch (err) {
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">List your studio</h1>
      <p className="mt-2 opacity-70">
        Share your space with creators. Fill in the details below.
      </p>

      <form
        onSubmit={handleSubmit}
        method="post"
        className="mt-8 space-y-5 rounded-box border border-base-300 bg-base-200 p-6 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="form-control sm:col-span-2">
            <span className="mb-1 text-sm font-medium">Studio title</span>
            <input name="title" required className="input input-bordered w-full" placeholder="Sunlit Loft Photo Studio" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Category</span>
            <select name="category" required defaultValue="" className="select select-bordered w-full">
              <option value="" disabled>Select a category</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Location / address</span>
            <input name="location" required className="input input-bordered w-full" placeholder="Banani, Dhaka" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Hourly rate ($)</span>
            <input name="hourlyRate" type="number" min="1" required className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Security deposit ($)</span>
            <input name="securityDeposit" type="number" min="0" required className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Max capacity (people)</span>
            <input name="maxCapacity" type="number" min="1" required className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Photos (up to 4)</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFiles}
              className="file-input file-input-bordered w-full"
            />
            {files.length > 0 && (
              <span className="mt-1 text-xs opacity-70">{files.length} image(s) selected</span>
            )}
          </label>
        </div>

        <div>
          <span className="mb-2 block text-sm font-medium">Amenities</span>
          <div className="flex flex-wrap gap-2">
            {amenityOptions.map((a) => {
              const active = amenities.includes(a);
              return (
                <button
                  type="button"
                  key={a}
                  onClick={() => toggleAmenity(a)}
                  className={`btn btn-sm rounded-full ${active ? "btn-primary" : "btn-outline"}`}
                >
                  {a}
                </button>
              );
            })}
          </div>
        </div>

        <label className="form-control">
          <span className="mb-1 text-sm font-medium">Detailed overview</span>
          <textarea
            name="overview"
            required
            rows={5}
            className="textarea textarea-bordered w-full"
            placeholder="Describe the space, natural light, equipment, house rules..."
          />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Host name</span>
            <input value={user?.name || ""} readOnly className="input input-bordered w-full opacity-70" />
          </label>
          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Host email</span>
            <input value={user?.email || ""} readOnly className="input input-bordered w-full opacity-70" />
          </label>
        </div>

        <button disabled={submitting} className="btn btn-primary w-full sm:w-auto">
          {submitting ? (
            <>
              <span className="loading loading-spinner" /> Uploading...
            </>
          ) : (
            "Publish studio"
          )}
        </button>
      </form>
    </section>
  );
}