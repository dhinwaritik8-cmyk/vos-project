"use client";

import Link from "next/link";
import { useProjectBookings } from "../hooks/use-project-bookings";

export default function ProjectBookings({
  projectId,
}: {
  projectId: string;
}) {

  const {
    data: bookings = [],
    isLoading,
    isError,
  } = useProjectBookings(projectId);

  if (isLoading) {
    return (
      <section className="rounded-3xl border bg-white p-8">
        Loading bookings...
      </section>
    );
  }

  if (isError) {
    return (
      <section className="rounded-3xl border bg-white p-8 text-red-500">
        Failed to load bookings.
      </section>
    );
  }

  return (

    <section className="rounded-3xl border bg-white p-8 space-y-6">

      <div className="flex items-center justify-between">

        <h2 className="text-2xl font-black">
          Bookings
        </h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold">
          {bookings.length}
        </span>

      </div>

      {!bookings.length && (

        <div className="rounded-xl border border-dashed p-8 text-center text-slate-500">
          No bookings found for this project.
        </div>

      )}

      {!!bookings.length && (

        <div className="overflow-x-auto">

          <table className="min-w-full">

            <thead>

              <tr className="border-b">

                <th className="py-3 text-left">
                  Customer
                </th>

                <th className="py-3 text-left">
                  Plot
                </th>

                <th className="py-3 text-left">
                  Status
                </th>

                <th className="py-3 text-left">
                  Booking Date
                </th>

                <th className="py-3 text-right">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {bookings.map((booking: any) => (

                <tr
                  key={booking.id}
                  className="border-b"
                >

                  <td className="py-4">

                    {booking.customer
                      ? `${booking.customer.firstName} ${booking.customer.lastName}`
                      : "-"}

                  </td>

                  <td className="py-4">

                    {booking.plot?.plotNumber ?? "-"}

                  </td>

                  <td className="py-4">

                    {booking.status}

                  </td>

                  <td className="py-4">

                    {new Date(
                      booking.createdAt
                    ).toLocaleDateString()}

                  </td>

                  <td className="py-4 text-right">

                    <Link
                      href={`/bookings/${booking.id}`}
                      className="font-semibold text-emerald-600"
                    >
                      View
                    </Link>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>

  );

}