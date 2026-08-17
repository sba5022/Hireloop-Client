"use client";

import { Button } from "@heroui/react";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client"
const Navbar = () => {
  const {
    data: session,
    isPending,
  } = authClient.useSession();
  console.log("session",session);
  const user = session?.user;
  const handleSignOut = async () => {
    await  authClient.signOut();
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-base-300 bg-base-100/90 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-3 items-center h-16">

          {/* LEFT — Logo */}
          <div className="flex justify-start">
            <Link
              href="/"
              className="flex items-center gap-2 group"
            >
              {/* Logo */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <span className="text-xl font-extrabold">
                  H
                </span>
              </div>

              {/* Brand */}
              <span className="text-2xl font-extrabold tracking-tight">
                Hire<span className="text-indigo-600">Loop</span>
              </span>
            </Link>
          </div>

          {/* CENTER — Navigation */}
          <div className="hidden md:flex justify-center items-center gap-2">

            <Link
              href="/jobs"
              className="px-4 py-2 rounded-lg font-medium hover:bg-base-200 hover:text-indigo-600 transition"
            >
              Browse Jobs
            </Link>

            <Link
              href="/companies"
              className="px-4 py-2 rounded-lg font-medium hover:bg-base-200 hover:text-indigo-600 transition"
            >
              Companies
            </Link>

            <Link
              href="/pricing"
              className="px-4 py-2 rounded-lg font-medium hover:bg-base-200 hover:text-indigo-600 transition"
            >
              Pricing
            </Link>

          </div>

          {/* RIGHT — Auth buttons */}
          <div className="flex justify-end items-center gap-3">

            {user?
            <>
            {user.name}
            <Button
            onClick={handleSignOut}
            variant="ghost">sign out</Button>
            </>
            :
            <>
            <Link
              href="/login"
              className="hidden sm:block font-semibold px-3 py-2 rounded-lg hover:bg-base-200 hover:text-indigo-600 transition"
            >
              Sign In
            </Link>
            </>}

            {/* <Link
              href="/register"
              className="btn text-white border-none  hover:bg-base-200 hover:text-indigo-600  rounded-lg px-5"
            >
              signup
            </Link> */}
<Link
              href="/register"
              className="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none rounded-lg px-5"
            >
           Get Started
            </Link>
            {/* Mobile menu */}
            <div className="dropdown dropdown-end md:hidden">

              <button
                tabIndex={0}
                className="btn btn-ghost btn-circle"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <ul
                tabIndex={0}
                className="menu dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-xl w-52 border border-base-300"
              >
                <li>
                  <Link href="/jobs">
                    Browse Jobs
                  </Link>
                </li>

                <li>
                  <Link href="/companies">
                    Companies
                  </Link>
                </li>

                <li>
                  <Link href="/pricing">
                    Pricing
                  </Link>
                </li>

                <li>
                  <Link href="/signin">
                    Sign In
                  </Link>
                </li>

                <li>
                  <Link href="/get-started">
                    Get Started
                  </Link>
                </li>
              </ul>

            </div>

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;