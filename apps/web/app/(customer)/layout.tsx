"use client";

import Sidebar from "@/components/layout/sidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import { useProtectedRoute } from "@/hooks/use-protected-route";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isAuthenticated } = useProtectedRoute(["CUSTOMER"]);

  if (isLoading || !isAuthenticated) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main */}
      <div className="lg:pl-72">
        <DashboardHeader />

        <main className="p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}