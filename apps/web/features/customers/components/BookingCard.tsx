"use client";

import { Building2, MapPinned, Wallet } from "lucide-react";

interface Props {
  booking: any;
}

export default function BookingCard({ booking }: Props) {
  const total = Number(
    booking.totalAmount || booking.bookingAmount || 0
  );

  const paid =
    booking.payments?.reduce(
      (sum: number, payment: any) => sum + Number(payment.amount || 0),
      0
    ) || 0;

  const percentage =
    total > 0
      ? Math.min((paid / total) * 100, 100)
      : 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-black">
            {booking.project?.name || "Project"}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-slate-500">
            <MapPinned className="h-4 w-4" />
            Plot {booking.plot?.plotNumber || "-"}
          </div>
        </div>

        <span className="rounded-full bg-green-100 px-4 py-1 text-xs font-bold text-green-700">
          {booking.status}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-slate-500">
            <Building2 className="h-4 w-4" />
            Total
          </div>

          <p className="mt-2 text-xl font-black">
            ₹{total.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-slate-500">
            <Wallet className="h-4 w-4" />
            Paid
          </div>

          <p className="mt-2 text-xl font-black text-emerald-700">
            ₹{paid.toLocaleString("en-IN")}
          </p>
        </div>

      </div>

      <div className="mt-6">

        <div className="mb-2 flex justify-between text-sm">
          <span>Payment Progress</span>
          <span>{percentage.toFixed(0)}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-700"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>

      </div>

    </div>
  );
}
