"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-base-200 border-t border-base-300">

      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">

            <Link
              href="/"
              className="flex items-center gap-2 group w-fit"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <span className="text-xl font-extrabold">
                  H
                </span>
              </div>

              <span className="text-2xl font-extrabold">
                Hire<span className="text-indigo-600">Loop</span>
              </span>
            </Link>

            <p className="mt-4 text-base-content/70 leading-7 max-w-xs">
              Connecting talented people with opportunities that
              help careers grow. Find your next opportunity with
              HireLoop.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-sm bg-base-100 border-base-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600"
              >
                in
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-sm bg-base-100 border-base-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600"
              >
                GH
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-sm bg-base-100 border-base-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600"
              >
                𝕏
              </a>

            </div>

          </div>


          {/* For Job Seekers */}
          <div>

            <h3 className="font-bold text-lg mb-4">
              For Job Seekers
            </h3>

            <ul className="space-y-3 text-base-content/70">

              <li>
                <Link
                  href="/jobs"
                  className="hover:text-indigo-600 transition"
                >
                  Browse Jobs
                </Link>
              </li>

              <li>
                <Link
                  href="/companies"
                  className="hover:text-indigo-600 transition"
                >
                  Explore Companies
                </Link>
              </li>

              <li>
                <Link
                  href="/saved-jobs"
                  className="hover:text-indigo-600 transition"
                >
                  Saved Jobs
                </Link>
              </li>

              <li>
                <Link
                  href="/profile"
                  className="hover:text-indigo-600 transition"
                >
                  My Profile
                </Link>
              </li>

            </ul>

          </div>


          {/* For Employers */}
          <div>

            <h3 className="font-bold text-lg mb-4">
              For Employers
            </h3>

            <ul className="space-y-3 text-base-content/70">

              <li>
                <Link
                  href="/post-job"
                  className="hover:text-indigo-600 transition"
                >
                  Post a Job
                </Link>
              </li>

              <li>
                <Link
                  href="/candidates"
                  className="hover:text-indigo-600 transition"
                >
                  Find Candidates
                </Link>
              </li>

              <li>
                <Link
                  href="/pricing"
                  className="hover:text-indigo-600 transition"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  href="/employer-dashboard"
                  className="hover:text-indigo-600 transition"
                >
                  Employer Dashboard
                </Link>
              </li>

            </ul>

          </div>


          {/* Company */}
          <div>

            <h3 className="font-bold text-lg mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-base-content/70">

              <li>
                <Link
                  href="/about"
                  className="hover:text-indigo-600 transition"
                >
                  About HireLoop
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-indigo-600 transition"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="hover:text-indigo-600 transition"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="hover:text-indigo-600 transition"
                >
                  Terms & Conditions
                </Link>
              </li>

            </ul>

          </div>

        </div>


        {/* Bottom section */}
        <div className="divider mt-12"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-base-content/60">

          <p>
            © {new Date().getFullYear()} HireLoop. All rights reserved.
          </p>

          <p>
            Built to connect <span className="text-indigo-600 font-semibold">
              talent
            </span> with opportunity.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;