"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";
import { signUp, signIn } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [passError, setPassError] = useState("");

  const validatePassword = (pw) => {
    if (!/[A-Z]/.test(pw)) return "Password must have an uppercase letter.";
    if (!/[a-z]/.test(pw)) return "Password must have a lowercase letter.";
    if (pw.length < 6) return "Password must be at least 6 characters.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const image = form.photo.value.trim();
    const password = form.password.value;

    const err = validatePassword(password);
    setPassError(err);
    if (err) {
      toast.error(err);
      return;
    }

    setLoading(true);
    const { error } = await signUp.email({ name, email, password, image });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Registration failed.");
      return;
    }
    toast.success("Account created! Please log in.");
    router.push("/login");
  };

  const handleGoogle = async () => {
    await signIn.social({ provider: "google", callbackURL: "/" });
  };

  return (
    <section className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-box border border-base-300 bg-base-200 p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm opacity-70">
          Join StudioSpace to book and host creative studios.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input name="name" required placeholder="Full name" className="input input-bordered w-full" />
          <input name="email" type="email" required placeholder="Email" className="input input-bordered w-full" />
          <input name="photo" type="url" required placeholder="Photo URL" className="input input-bordered w-full" />
          <div>
            <input name="password" type="password" required placeholder="Password" className="input input-bordered w-full" />
            {passError && <p className="mt-1 text-sm text-error">{passError}</p>}
          </div>
          <button disabled={loading} className="btn btn-primary w-full">
            {loading ? <span className="loading loading-spinner" /> : "Register"}
          </button>
        </form>

        <div className="divider text-xs">OR</div>
        <button onClick={handleGoogle} className="btn btn-outline w-full">
          <FcGoogle size={20} /> Continue with Google
        </button>

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary">Login</Link>
        </p>
      </div>
    </section>
  );
}