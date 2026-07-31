"use client";

import { useState } from "react";

import {
  ChevronDown,
  HelpCircle,
} from "lucide-react";


interface FAQ {
  question: string;
  answer: string;
}


interface FaqsProps {
  faqs?: FAQ[];
}


const defaultFaqs = [
  {
    question:
      "Are all properties legally verified?",
    answer:
      "Yes. Every property is properly verified with required documentation before being presented to customers.",
  },
  {
    question:
      "Do you help with property loans?",
    answer:
      "Yes. We assist customers with trusted banking partners and smooth loan processing.",
  },
  {
    question:
      "Can I schedule a site visit?",
    answer:
      "Yes. Our team can arrange a site visit according to your convenient schedule.",
  },
  {
    question:
      "Do you offer both residential and commercial properties?",
    answer:
      "Yes. We provide residential plots, villas, apartments and commercial investment opportunities.",
  },
];


export default function Faqs({
  faqs,
}: FaqsProps) {


  const data =
    faqs?.length
      ? faqs
      : defaultFaqs;


  const [active, setActive] =
    useState<number | null>(0);



  return (

    <section className="section-padding bg-white">


      <div className="container-main">


        <div className="grid gap-14 lg:grid-cols-2">


          {/* Left */}


          <div>


            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              FAQs
            </span>


            <h2 className="mt-5 heading-xl text-slate-900">
              Frequently Asked Questions
            </h2>


            <p className="mt-6 text-lg leading-8 text-slate-600">
              Find answers to common questions about properties, investments and our services.
            </p>



            <div className="mt-10 flex items-center gap-4 rounded-3xl bg-emerald-50 p-6">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600">

                <HelpCircle
                  className="text-white"
                />

              </div>


              <div>

                <p className="font-bold text-slate-900">
                  Need More Help?
                </p>

                <p className="text-sm text-slate-600">
                  Contact our property experts.
                </p>

              </div>


            </div>


          </div>




          {/* Accordion */}


          <div className="space-y-4">


            {data.map((faq, index) => (


              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200"
              >


                <button
                  onClick={() =>
                    setActive(
                      active === index
                        ? null
                        : index
                    )
                  }
                  className="flex w-full items-center justify-between p-6 text-left"
                >


                  <span className="pr-5 font-semibold text-slate-900">
                    {faq.question}
                  </span>


                  <ChevronDown
                    size={22}
                    className={`shrink-0 text-emerald-600 transition ${
                      active === index
                        ? "rotate-180"
                        : ""
                    }`}
                  />


                </button>



                {active === index && (

                  <div className="border-t border-slate-100 px-6 pb-6 pt-5 text-slate-600 leading-7">

                    {faq.answer}

                  </div>

                )}


              </div>


            ))}


          </div>


        </div>


      </div>


    </section>

  );
}