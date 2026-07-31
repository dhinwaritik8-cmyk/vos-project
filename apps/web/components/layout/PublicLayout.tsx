"use client";

import { ReactNode } from "react";

import Header from "./Header";

interface PublicLayoutProps {
  children: ReactNode;
}

export default function PublicLayout({
  children,
}: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>{children}</main>
    </div>
  );
}