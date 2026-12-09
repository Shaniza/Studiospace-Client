import { Suspense } from "react";
import StudioDetails from "@/components/StudioDetails";

export const metadata = {
  title: "Studio Details | StudioSpace",
};

export default function StudioDetailsPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      }
    >
      <StudioDetails params={params} />
    </Suspense>
  );
}