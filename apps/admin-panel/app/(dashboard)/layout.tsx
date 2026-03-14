"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { RouteChangeLoader } from "@/components/RouteChangeLoader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div className="flex h-screen overflow-hidden bg-jet">
      <RouteChangeLoader />
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden lg:overflow-auto min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 lg:pt-6 pt-20">
          {children}
        </main>
      </div>
    </div>
  );
}
