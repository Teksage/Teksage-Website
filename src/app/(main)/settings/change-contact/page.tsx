"use client";

import { Suspense } from "react";
import { PageLoadingCenter } from "@/components/common/Loader";
import { ChangeContactView } from "@/components/settings/ChangeContactView";
import { PrimaryOnlyGuard } from "@/components/family/PrimaryOnlyGuard";

export default function ChangeContactPage() {
  return (
    <Suspense fallback={<PageLoadingCenter className="min-h-dvh" />}>
      <PrimaryOnlyGuard>
        <ChangeContactView />
      </PrimaryOnlyGuard>
    </Suspense>
  );
}
