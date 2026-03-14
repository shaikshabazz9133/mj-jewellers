"use client";

import { StoreProvider, useStore } from "@/lib/store";
import { PageLoader } from "@/components/PageLoader";

function AppLoader({ children }: { children: React.ReactNode }) {
  const { isLoaded } = useStore();
  return (
    <>
      <PageLoader show={!isLoaded} />
      {children}
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <AppLoader>{children}</AppLoader>
    </StoreProvider>
  );
}
