import { get } from "@/lib/request";
import type { DashboardResponse } from "@/types/dashboard";

export function getAdminDashboard() {
  return get<DashboardResponse>("/dashboard/admin");
}