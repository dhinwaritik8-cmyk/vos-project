"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Share2,
  AtSign,
  Play,
} from "lucide-react";
import { WebsiteSettings } from "@/types/settings";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";
interface TopBarProps {
  settings?: WebsiteSettings;
}

export default function TopBar({ settings }: TopBarProps) {
  return (
    <div className="hidden border-b border-slate-800 bg-slate-950 text-slate-300 lg:block">
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-between px-6">

        {/* Left */}

        <div className="flex items-center gap-6 text-sm">

          {settings?.phone && (
            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-2 transition hover:text-emerald-400"
            >
              <Phone size={14} />
              <span>{settings.phone}</span>
            </a>
          )}

          {settings?.email && (
            <a
              href={`mailto:${settings.email}`}
              className="flex items-center gap-2 transition hover:text-emerald-400"
            >
              <Mail size={14} />
              <span>{settings.email}</span>
            </a>
          )}

          {settings?.address && (
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>{settings.address}</span>
            </div>
          )}

        </div>

        {/* Right */}

        <div className="flex items-center gap-3">

          {settings?.facebook && (
            <Link
              href={settings.facebook}
              target="_blank"
              className="rounded-full p-2 transition hover:bg-white/10 hover:text-white"
            >
              <FaFacebookF size={16} />
            </Link>
          )}

          {settings?.instagram && (
            <Link
              href={settings.instagram}
              target="_blank"
              className="rounded-full p-2 transition hover:bg-white/10 hover:text-white"
            >
              <FaInstagram size={16} />
            </Link>
          )}

          {settings?.linkedin && (
            <Link
              href={settings.linkedin}
              target="_blank"
              className="rounded-full p-2 transition hover:bg-white/10 hover:text-white"
            >
              <FaLinkedinIn size={16} />
            </Link>
          )}

          {settings?.youtube && (
            <Link
              href={settings.youtube}
              target="_blank"
              className="rounded-full p-2 transition hover:bg-white/10 hover:text-white"
            >
              <FaYoutube size={16} />
            </Link>
          )}

        </div>
      </div>
    </div>
  );
}