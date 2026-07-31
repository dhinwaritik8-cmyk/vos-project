"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  CheckCircle2,
  Award,
  Building2,
} from "lucide-react";


interface AboutData {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  experience: number;
  features: string[];
}


interface AboutProps {
  about?: AboutData;
}


export default function About({
  about,
}: AboutProps) {


  const defaultData = {
    title:
      "Creating Landmarks That Define Modern Living",

    subtitle:
      "About Vasundhara Developers",

    description:
      "We create thoughtfully planned residential and commercial spaces with a focus on quality, transparency and long-term value.",

    image:
      about?.image?.startsWith("http")
        ? about.image
        : `${process.env.NEXT_PUBLIC_MEDIA_URL}${about?.image ?? ""}`,

    experience:
      15,

    features: [
      "Premium quality construction",
      "Transparent documentation",
      "Prime locations",
      "Customer focused approach",
    ],
  };


  const data = about ?? defaultData;


  return (

    <section className="section-padding bg-white">

      <div className="container-main">


        <div className="grid items-center gap-16 lg:grid-cols-2">


          {/* Image */}


          <div className="relative">


            <div className="image-hover overflow-hidden rounded-[32px]">


              <Image
                src={data.image}
                alt={data.title}
                width={700}
                height={700}
                className="h-[600px] w-full object-cover"
              />


            </div>



            {/* Experience Card */}


            <div className="absolute -bottom-8 -right-5 rounded-3xl bg-emerald-600 p-8 text-white shadow-2xl">


              <p className="text-5xl font-black">
                {data.experience}+
              </p>


              <p className="mt-2">
                Years Experience
              </p>


            </div>


          </div>





          {/* Content */}


          <div>


            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">

              {data.subtitle}

            </span>



            <h2 className="mt-5 heading-xl text-slate-900">

              {data.title}

            </h2>



            <p className="mt-7 text-lg leading-8 text-slate-600">

              {data.description}

            </p>




            <div className="mt-10 grid gap-5 sm:grid-cols-2">


              {data.features.map((feature:any)=> (

                <div
                  key={feature}
                  className="flex items-center gap-3"
                >

                  <CheckCircle2
                    className="text-emerald-600"
                  />


                  <span className="font-medium text-slate-700">

                    {feature}

                  </span>


                </div>

              ))}


            </div>




            <div className="mt-12 flex gap-5">


              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-5">

                <Building2
                  className="text-emerald-600"
                />

                <div>

                  <p className="font-bold text-slate-900">
                    Premium
                  </p>

                  <p className="text-sm text-slate-500">
                    Developments
                  </p>

                </div>

              </div>




              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-5">

                <Award
                  className="text-emerald-600"
                />

                <div>

                  <p className="font-bold text-slate-900">
                    Trusted
                  </p>

                  <p className="text-sm text-slate-500">
                    Builder
                  </p>

                </div>

              </div>


            </div>





            <Link
              href="/about"
              className="btn-primary mt-12"
            >

              Learn More

              <ArrowRight size={18}/>

            </Link>


          </div>


        </div>


      </div>


    </section>

  );
}