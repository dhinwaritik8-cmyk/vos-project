"use client";

import { useQuery } from "@tanstack/react-query";

import Navbar from "./Navbar";
import TopBar from "./TopBar";

import { SettingsService } from "@/services/settings/settings.service";
import { WebsiteSettings } from "@/types/settings";

export default function Header() {
  const {
    data,
    isLoading,
    isError,
  } = useQuery<WebsiteSettings>({
    queryKey: ["website-settings"],
    queryFn: SettingsService.getPublic,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    retry: 2,
    refetchOnWindowFocus: false,
  });

  if (isLoading) {
    return (
      <>
        <TopBar />

        <Navbar />
      </>
    );
  }

  if (isError) {
    return (
      <>
        <TopBar />

        <Navbar />
      </>
    );
  }

  return (
    <>
      <TopBar settings={data} />

      <Navbar settings={data} />
    </>
  );
}