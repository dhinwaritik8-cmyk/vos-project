"use client";

import { Building2, CalendarDays } from "lucide-react";

import BookingCard from "../components/BookingCard";
import CustomerHero from "../components/CustomerHero";
import CustomerLeadCard from "../components/CustomerLeadCard";
import CustomerSiteVisitCard from "../components/CustomerSiteVisitCard";
import CustomerStats from "../components/CustomerStats";
import PaymentProgress from "../components/PaymentProgress";
import { useCustomerDashboard } from "../hooks/use-customer-dashboard";

export default function CustomerDashboard() {
  const { data, isLoading } = useCustomerDashboard();

  if (isLoading) {
    return (
      <div className="p-6">
        Loading Dashboard...
      </div>
    );
  }

  const leads = data?.leads ?? [];
  const siteVisits = data?.siteVisits ?? [];
  const bookings = data?.bookings ?? [];
  const dashboardStats = data?.stats ?? {};

  return (
    <div className="space-y-8">

      <CustomerHero />

      <CustomerStats
        leads={leads}
        siteVisits={siteVisits}
        stats={dashboardStats}
      />

      <PaymentProgress
        bookings={bookings}
        totalPaid={dashboardStats.totalPaid || 0}
      />

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-blue-600" />
          <h2 className="text-2xl font-black">
            My Enquiries
          </h2>
        </div>

        {leads.length ? (
          <div className="space-y-4">
            {leads.map((lead: any) => (
              <CustomerLeadCard
                key={lead.id}
                lead={lead}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-500">
            No enquiries found.
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-emerald-600" />
          <h2 className="text-2xl font-black">
            My Site Visits
          </h2>
        </div>

        {siteVisits.length ? (
          <div className="space-y-4">
            {siteVisits.map((visit: any) => (
              <CustomerSiteVisitCard
                key={visit.id}
                visit={visit}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-500">
            No site visits scheduled.
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-purple-600" />
          <h2 className="text-2xl font-black">
            My Bookings
          </h2>
        </div>

        {bookings.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {bookings.map((booking: any) => (
              <BookingCard
                key={booking.id}
                booking={booking}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-500">
            No bookings found.
          </div>
        )}
      </section>

    </div>
  );
}
