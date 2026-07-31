"use client";

import { useQuery } from "@tanstack/react-query";
import { bookingService } from "../services/booking.service";

export function useProjectBookings(
  projectId: string
) {

  return useQuery({

    queryKey: [
      "project-bookings",
      projectId,
    ],

    queryFn: () =>
      bookingService.getByProject(projectId),

    enabled: !!projectId,

  });

}