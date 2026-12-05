"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

const API = process.env.NEXT_PUBLIC_API_URL;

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

export default function EditStudioPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const [studio, setStudio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [amenities, setAmenities] = useState([]);
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/studios/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Studio not found");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setStudio(data);
        setAmenities(data.amenities || []);
      })
      .catch((err) => {
        toast.error(err.message || "Could not load the studio.");
        router.replace("/my-listings");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, router]);

  // অন্যের স্টুডিও এডিট করা আটকাও
  useEffect(() => {
    if (studio && user && studio.ownerEmail !== user.email) {
      toast.error("You can only edit your own listings.");
      router.replace("/my-listings");
    }
  }, [studio, user, router]);

  const toggleAmenity = (a) =>
    setAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );

  const handleFiles = (e) => setFiles(Array.from(e.target.files).slice(0, 4));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (amenities.length === 0) {
      toast.error("Please select at least one amenity.");
      return;
    }

    setSubmitting(true);
    try {
      let images = studio.images || [studio.image];
      if (files.length > 0) {
        images = await Promise.all(files.map(uploadToImgbb));
      }

      const updated = {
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
      };

      const res = await fetch(`${API}/studios/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error("Server rejected the update");

      toast.success("Studio updated successfully!");
      router.push("/my-listings");
    } catch (err) {
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !studio) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="skeleton h-10 w-1/2" />
        <div className="skeleton mt-8 h-96 w-full" />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Update your studio</h1>
      <p className="mt-2 opacity-70">Edit the details and save your changes.</p>

      <form
        onSubmit={handleSubmit}
        method="post"
        className="mt-8 space-y-5 rounded-box border border-base-300 bg-base-200 p-6 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="form-control sm:col-span-2">
            <span className="mb-1 text-sm font-medium">Studio title</span>
            <input name="title" required defaultValue={studio.title} className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Category</span>
            <select name="category" required defaultValue={studio.category} className="select select-bordered w-full">
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Location / address</span>
            <input name="location" required defaultValue={studio.location} className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Hourly rate ($)</span>
            <input name="hourlyRate" type="number" min="1" required defaultValue={studio.hourlyRate} className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Security deposit ($)</span>
            <input name="securityDeposit" type="number" min="0" required defaultValue={studio.securityDeposit} className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Max capacity (people)</span>
            <input name="maxCapacity" type="number" min="1" required defaultValue={studio.maxCapacity} className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Replace photos (optional, up to 4)</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFiles}
              className="file-input file-input-bordered w-full"
            />
            <span className="mt-1 text-xs opacity-70">
              {files.length > 0
                ? `${files.length} new image(s) selected`
                : "Leave empty to keep current photos"}
            </span>
          </label>
        </div>

        {/* বর্তমান ছবি */}
        <div className="flex flex-wrap gap-2">
          {(studio.images || [studio.image]).map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="Current" className="h-16 w-24 rounded-lg object-cover" />
          ))}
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
          <textarea name="overview" required rows={5} defaultValue={studio.overview} className="textarea textarea-bordered w-full" />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Host name</span>
            <input value={studio.ownerName} readOnly className="input input-bordered w-full opacity-70" />
          </label>
          <label className="form-control">
            <span className="mb-1 text-sm font-medium">Host email</span>
            <input value={studio.ownerEmail} readOnly className="input input-bordered w-full opacity-70" />
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <button disabled={submitting} className="btn btn-primary">
            {submitting ? (
              <>
                <span className="loading loading-spinner" /> Saving...
              </>
            ) : (
              "Save changes"
            )}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => router.push("/my-listings")}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}