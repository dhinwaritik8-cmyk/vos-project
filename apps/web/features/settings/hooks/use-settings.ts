"use client";

import { useQuery } from "@tanstack/react-query";
import { SettingsService } from "@/services/settings/settings.service";

export function useSettings() {
  return useQuery({
    queryKey: ["settings", "public"],
    queryFn: SettingsService.getPublic,
    staleTime: 1000 * 60 * 10,
  });
}