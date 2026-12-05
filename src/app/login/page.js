"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";
import { signIn, useSession } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { data: session, isPending } = useSession();

  const getRedirectTo = () => {
    const params = new URLSearchParams(window.location.search);
    const target = params.get("redirect");
    return target && target.startsWith("/") && !target.startsWith("//")
      ? target
      : "/";
  };

  // আগে থেকেই লগইন থাকলে সরাসরি গন্তব্যে পাঠাও
  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace(getRedirectTo());
    }
  }, [isPending, session, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setLoading(true);
    const { error } = await signIn.email({
      email: form.email.value.trim(),
      password: form.password.value,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Invalid email or password.");
      return;
    }
    toast.success("Welcome back!");
    router.replace(getRedirectTo());
    router.refresh();
  };

  const handleGoogle = async () => {
    await signIn.social({ provider: "google", callbackURL: getRedirectTo() });
  };

  return (
    <section className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-box border border-base-300 bg-base-200 p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-sm opacity-70">
          Log in to manage your studios and bookings.
        </p>

        <form onSubmit={handleSubmit} method="post" className="mt-6 space-y-4">
          <input name="email" type="email" required placeholder="Email" className="input input-bordered w-full" />
          <input name="password" type="password" required placeholder="Password" className="input input-bordered w-full" />
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-primary"
              onClick={() => toast("Password reset is not available yet.")}
            >
              Forgot password?
            </button>
          </div>
          <button disabled={loading} className="btn btn-primary w-full">
            {loading ? <span className="loading loading-spinner" /> : "Login"}
          </button>
        </form>

        <div className="divider text-xs">OR</div>
        <button onClick={handleGoogle} className="btn btn-outline w-full">
          <FcGoogle size={20} /> Continue with Google
        </button>

        <p className="mt-6 text-center text-sm">
          New to StudioSpace?{" "}
          <Link href="/register" className="font-semibold text-primary">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}