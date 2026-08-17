"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, Briefcase, ArrowRight, CheckCircle } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-base-100">

      {/* Background decoration */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
      <div className="absolute top-20 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 py-20 md:py-28">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            {/* Small badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-600 font-semibold text-sm mb-6"
            >
              <CheckCircle size={16} />
              Trusted by job seekers worldwide
            </motion.div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">

              Find the job
              <br />

              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                you deserve.
              </span>

            </h1>

            {/* Description */}
            <p className="mt-6 text-lg md:text-xl text-base-content/70 max-w-xl leading-8">
              Discover thousands of opportunities from top companies
              and take the next step toward your dream career.
            </p>

            {/* Search box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 p-2 bg-base-100 border border-base-300 shadow-xl rounded-2xl flex flex-col md:flex-row gap-2"
            >

              {/* Job search */}
              <div className="flex items-center gap-3 px-4 py-3 flex-1">
                <Search className="text-indigo-600" size={21} />

                <input
                  type="text"
                  placeholder="Job title, keyword..."
                  className="w-full bg-transparent outline-none"
                />
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 px-4 py-3 flex-1 border-t md:border-t-0 md:border-l border-base-300">
                <MapPin className="text-indigo-600" size={21} />

                <input
                  type="text"
                  placeholder="Location"
                  className="w-full bg-transparent outline-none"
                />
              </div>

              <Link
                href="/jobs"
                className="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none rounded-xl px-7"
              >
                Search Jobs
              </Link>

            </motion.div>

            {/* CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-4">

              <Link
                href="/jobs"
                className="btn btn-lg bg-indigo-600 hover:bg-indigo-700 text-white border-none rounded-xl px-7"
              >
                Browse Jobs
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/get-started"
                className="btn btn-lg btn-ghost rounded-xl"
              >
                Get Started
              </Link>

            </div>

          </motion.div>


          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >

            {/* Main card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 bg-base-100 border border-base-300 shadow-2xl rounded-3xl p-7"
            >

              <div className="flex justify-between items-center mb-7">

                <div>
                  <p className="text-sm text-base-content/60">
                    Featured opportunity
                  </p>

                  <h3 className="text-xl font-bold mt-1">
                    Senior Frontend Developer
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                  <Briefcase className="text-indigo-600" />
                </div>

              </div>


              {/* Company */}
              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                  T
                </div>

                <div>
                  <h4 className="font-bold">
                    TechNova
                  </h4>

                  <p className="text-sm text-base-content/60">
                    Technology · Remote
                  </p>
                </div>

              </div>


              {/* Job details */}
              <div className="flex flex-wrap gap-2 mt-6">

                <span className="badge badge-lg">
                  Full Time
                </span>

                <span className="badge badge-lg">
                  Remote
                </span>

                <span className="badge badge-lg">
                  $80k - $120k
                </span>

              </div>


              {/* Progress */}
              <div className="mt-7">

                <div className="flex justify-between text-sm mb-2">
                  <span className="text-base-content/60">
                    Profile match
                  </span>

                  <span className="font-bold text-indigo-600">
                    92%
                  </span>
                </div>

                <progress
                  className="progress progress-primary w-full"
                  value="92"
                  max="100"
                />

              </div>

              <button className="btn btn-primary w-full mt-6 rounded-xl">
                View Opportunity
              </button>

            </motion.div>


            {/* Floating card — applicants */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-16 top-16 z-20 bg-base-100 border border-base-300 shadow-xl rounded-2xl p-4"
            >

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <CheckCircle className="text-green-500" size={20} />
                </div>

                <div>
                  <p className="font-bold">
                    1,240+
                  </p>

                  <p className="text-xs text-base-content/60">
                    Jobs available
                  </p>
                </div>

              </div>

            </motion.div>


            {/* Floating card — companies */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-10 bottom-12 z-20 bg-base-100 border border-base-300 shadow-xl rounded-2xl p-4"
            >

              <div className="flex items-center gap-3">

                <div className="flex -space-x-3">

                  <div className="w-9 h-9 rounded-full bg-indigo-500 border-2 border-base-100" />

                  <div className="w-9 h-9 rounded-full bg-purple-500 border-2 border-base-100" />

                  <div className="w-9 h-9 rounded-full bg-pink-500 border-2 border-base-100" />

                </div>

                <div>
                  <p className="font-bold">
                    500+
                  </p>

                  <p className="text-xs text-base-content/60">
                    Hiring companies
                  </p>
                </div>

              </div>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Banner;