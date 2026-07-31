"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-2xl font-bold">
              Vasundhara Developers
            </h3>

            <p className="mt-5 leading-8 text-slate-400">
              Delivering trusted real estate solutions with transparency,
              quality and long-term value.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Company
            </h4>

            <div className="space-y-3">
              <Link href="/about" className="block text-slate-400 hover:text-white">About</Link>
              <Link href="/projects-list" className="block text-slate-400 hover:text-white">Projects</Link>
              <Link href="/properties" className="block text-slate-400 hover:text-white">Properties</Link>
              <Link href="/contact" className="block text-slate-400 hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Support
            </h4>

            <div className="space-y-3">
              <Link href="/privacy-policy" className="block text-slate-400 hover:text-white">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="block text-slate-400 hover:text-white">Terms & Conditions</Link>
              <Link href="/faqs" className="block text-slate-400 hover:text-white">FAQs</Link>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Newsletter
            </h4>

            <p className="mb-5 text-slate-400">
              Subscribe to receive our latest updates.
            </p>

            <input
              placeholder="Your Email"
              className="mb-4 h-12 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 outline-none"
            />

            <button className="h-12 w-full rounded-xl bg-emerald-600 font-semibold">
              Subscribe
            </button>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-800 pt-8 text-center text-slate-500">
          © {new Date().getFullYear()} Vasundhara Developers. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}