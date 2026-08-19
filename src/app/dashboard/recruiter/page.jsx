"use client";

import { useSession } from "@/lib/auth-client";
import React from "react";

const RecruiterHome = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  const user = session?.user;

  // Replace these with API/database values later
  const stats = [
    {
      title: "Total Job Posts",
      value: 24,
      description: "Jobs posted by you",
      icon: "💼",
    },
    {
      title: "Total Applicants",
      value: 186,
      description: "Applications received",
      icon: "👥",
    },
    {
      title: "Active Jobs",
      value: 18,
      description: "Currently accepting applications",
      icon: "🟢",
    },
    {
      title: "Jobs Closed",
      value: 6,
      description: "No longer accepting applications",
      icon: "🔴",
    },
  ];

  return (
    <div className="min-h-screen bg-base-200 p-6 md:p-10">

      {/* Header */}
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            Welcome, {user?.name}
          </h1>

          <p className="text-base-content/60 mt-2">
            Here is an overview of your recruitment activity.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((stat) => (
            <div
              key={stat.title}
              className="card bg-base-100 shadow-lg border border-base-300"
            >
              <div className="card-body">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm text-base-content/60">
                      {stat.title}
                    </p>

                    <h2 className="text-4xl font-bold mt-2">
                      {stat.value}
                    </h2>
                  </div>

                  <div className="text-4xl">
                    {stat.icon}
                  </div>

                </div>

                <p className="text-sm text-base-content/50 mt-3">
                  {stat.description}
                </p>

              </div>
            </div>
          ))}

        </div>

        {/* Recent Activity */}
        <div className="mt-10">

          <div className="card bg-base-100 shadow-lg border border-base-300">

            <div className="card-body">

              <h2 className="card-title">
                Recruitment Overview
              </h2>

              <div className="divider"></div>

              <div className="grid md:grid-cols-3 gap-6">

                <div>
                  <p className="text-sm text-base-content/60">
                    Applications this month
                  </p>

                  <p className="text-2xl font-bold mt-1">
                    42
                  </p>
                </div>

                <div>
                  <p className="text-sm text-base-content/60">
                    Interviews scheduled
                  </p>

                  <p className="text-2xl font-bold mt-1">
                    15
                  </p>
                </div>

                <div>
                  <p className="text-sm text-base-content/60">
                    Candidates hired
                  </p>

                  <p className="text-2xl font-bold mt-1">
                    8
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default RecruiterHome;