"use client";

import {
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";


export default function Contact() {

  return (

    <section className="section-padding bg-white">


      <div className="container-main">


        <div className="grid gap-12 lg:grid-cols-2">



          {/* Left Content */}


          <div>


            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Contact Us
            </span>


            <h2 className="mt-5 heading-xl text-slate-900">
              Let's Discuss Your Next Property Investment
            </h2>


            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our real estate experts are ready to help you find the right property according to your needs and budget.
            </p>



            <div className="mt-10 space-y-6">


              <div className="flex items-center gap-5">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">

                  <Phone className="text-emerald-600" />

                </div>


                <div>

                  <p className="text-sm text-slate-500">
                    Call Us
                  </p>

                  <p className="font-semibold text-slate-900">
                    +91 99999 99999
                  </p>

                </div>

              </div>



              <div className="flex items-center gap-5">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">

                  <Mail className="text-emerald-600" />

                </div>


                <div>

                  <p className="text-sm text-slate-500">
                    Email
                  </p>

                  <p className="font-semibold text-slate-900">
                    info@vasundharadevelopers.com
                  </p>

                </div>

              </div>




              <div className="flex items-center gap-5">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">

                  <MapPin className="text-emerald-600" />

                </div>


                <div>

                  <p className="text-sm text-slate-500">
                    Office
                  </p>

                  <p className="font-semibold text-slate-900">
                    Jaipur, Rajasthan
                  </p>

                </div>

              </div>



            </div>


          </div>





          {/* Form */}


          <div className="luxury-card p-8 md:p-10">


            <h3 className="text-2xl font-bold text-slate-900">
              Send An Enquiry
            </h3>


            <p className="mt-3 text-slate-600">
              Fill the form and our team will contact you shortly.
            </p>



            <form className="mt-8 space-y-5">


              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-emerald-600"
              />


              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-emerald-600"
              />


              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-emerald-600"
              />


              <textarea
                placeholder="Message"
                rows={4}
                className="w-full rounded-xl border border-slate-200 px-5 py-4 outline-none transition focus:border-emerald-600"
              />


              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-600 px-6 py-4 font-semibold text-white transition hover:bg-emerald-500"
              >

                Send Enquiry

                <Send size={18}/>

              </button>


            </form>


          </div>


        </div>


      </div>


    </section>

  );
}