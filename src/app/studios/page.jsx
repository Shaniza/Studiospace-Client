import { Suspense } from "react";
import ExploreStudios from "@/components/ExploreStudios";

export const metadata = {
  title: "Explore Studios | StudioSpace",
};

export default function StudiosPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      }
    >
      <ExploreStudios />
    </Suspense>
  );
}