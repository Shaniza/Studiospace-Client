"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient, useSession } from "@/lib/auth-client";

export default function PrivateRoute({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (isPending) return;

    if (user) {
      setVerified(true);
      return;
    }

    // ক্যাশে ইউজার নেই: সার্ভার থেকে সরাসরি নিশ্চিত হতে হবে
    let cancelled = false;
    authClient.getSession({ fetchOptions: { cache: "no-store" } }).then((res) => {
      if (cancelled) return;
      if (res?.data?.user) {
        setVerified(true);
      } else {
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isPending, user, pathname, router]);

  if (!verified) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return children;
}