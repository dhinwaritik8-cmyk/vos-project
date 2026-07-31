"use client";

import { Wallet } from "lucide-react";

interface Props {
  bookings: any[];
  totalPaid: number;
}

export default function PaymentProgress({
  bookings,
  totalPaid,
}: Props) {
  const totalAmount = bookings.reduce(
    (sum, booking) => sum + Number(booking.totalAmount || booking.bookingAmount || 0),
    0
  );

  const paid = Number(totalPaid || 0);
  const remaining = Math.max(totalAmount - paid, 0);

  const percentage =
    totalAmount > 0
      ? Math.min((paid / totalAmount) * 100, 100)
      : 0;

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-emerald-100 p-3">
          <Wallet className="h-6 w-6 text-emerald-600" />
        </div>

        <div>
          <h2 className="text-xl font-black">
            Payment Progress
          </h2>

          <p className="text-sm text-slate-500">
            Track your booking payments
          </p>
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-2 flex justify-between text-sm">
          <span>{percentage.toFixed(0)}% Completed</span>
          <span className="font-semibold">
            ₹{paid.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="h-4 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-700"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-emerald-50 p-4">
            <p className="text-sm text-slate-500">
              Paid
            </p>

            <p className="mt-2 text-2xl font-black text-emerald-700">
              ₹{paid.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-2xl bg-red-50 p-4">
            <p className="text-sm text-slate-500">
              Remaining
            </p>

            <p className="mt-2 text-2xl font-black text-red-600">
              ₹{remaining.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
