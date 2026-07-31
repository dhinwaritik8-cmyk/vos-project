"use client";

import { useQuery } from "@tanstack/react-query";

import PublicLayout from "@/components/layout/PublicLayout";

import { WebsiteService } from "@/services/website/website.service";

import { Hero } from "@/features/website/hero";
import { FeaturedProjects } from "@/features/website/featured-projects";
import { About } from "@/features/website/about";
import { Contact } from "@/features/website/contact";
import { Footer } from "@/features/website/footer";


export default function HomePage() {

  const {
    data,
    isLoading,
  } = useQuery({

    queryKey: ["website-home"],

    queryFn: WebsiteService.getHome,

    staleTime: 1000 * 60 * 10,

    gcTime: 1000 * 60 * 30,

    refetchOnWindowFocus: false,

  });


  if (isLoading) {

    return (
      <section className="min-h-screen animate-pulse bg-slate-100" />
    );

  }


  return (

    <PublicLayout>


      <Hero
        hero={data?.hero}
        stats={data?.stats}
      />


      <FeaturedProjects />

      <About
        about={data?.about}
      />

      <Contact />


      <Footer />


    </PublicLayout>

  );

}