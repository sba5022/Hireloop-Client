import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="p-6 md:p-10">

      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          Welcome to HireLoop
        </h1>

        <p className="mt-2 text-base-content/60">
          Choose how you want to use your dashboard.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Job Seeker */}
        <Link
          href="/dashboard/job-seeker"
          className="card bg-base-200 border border-base-300 hover:shadow-xl hover:-translate-y-1 transition-all"
        >
          <div className="card-body">

            <div className="text-4xl mb-3">
              💼
            </div>

            <h2 className="card-title text-2xl">
              Job Seeker
            </h2>

            <p className="text-base-content/60">
              Find jobs, save opportunities, manage applications,
              and build your career profile.
            </p>

            <div className="card-actions justify-end mt-4">
              <span className="btn btn-primary">
                Enter Dashboard
              </span>
            </div>

          </div>
        </Link>


        {/* Recruiter */}
        <Link
          href="/dashboard/recruiter"
          className="card bg-base-200 border border-base-300 hover:shadow-xl hover:-translate-y-1 transition-all"
        >
          <div className="card-body">

            <div className="text-4xl mb-3">
              🏢
            </div>

            <h2 className="card-title text-2xl">
              Recruiter
            </h2>

            <p className="text-base-content/60">
              Post jobs, manage applications, find talented
              candidates, and manage your company.
            </p>

            <div className="card-actions justify-end mt-4">
              <span className="btn btn-primary">
                Enter Dashboard
              </span>
            </div>

          </div>
        </Link>

      </div>

    </div>
  );
}