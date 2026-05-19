
import axios from "axios";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

interface Job {
  jobId: string;
  title: string;
  description: string;
  budget: number;
  deadline: string;
  status: string;
}

export default async function TaskDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const jobId = resolvedParams.id;

  let job: Job | null = null;
  let error = "";

  if (!jobId || jobId === "undefined") {
    error = "Invalid Job ID provided in URL segment.";
  } else {
    try {
      // Axios API call
      const response = await axios.get(`http://localhost:3000/jobs/${jobId}`);
      job = response.data;
    } catch (err) {
      console.error("SSR Data Fetching Error:", err);
      error = "Could not load job details from the Postgres server.";
    }
  }

  if (error || !job) {
    return (
      <div className="p-6 bg-red-50 text-red-700 rounded-lg border border-red-200">
        <p className="font-semibold">{error || "Job not found."}</p>
        <Link
          href="/worker_dashboard/tasks"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Back to Tasks
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm space-y-6">
      {}
      <Link
        href="/worker_dashboard/tasks"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Back to All Tasks
      </Link>

      {}
      <div className="border-b border-gray-100 dark:border-gray-700 pb-4">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
          {job.title}
        </h2>
        <p className="text-xs text-gray-400 mt-2">Database UUID: {job.jobId}</p>
      </div>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300">
        <div className="flex items-center gap-2">
          <CurrencyDollarIcon className="h-5 w-5 text-indigo-600" />
          <span>
            Budget:{" "}
            <strong className="text-gray-900 dark:text-white">
              ${job.budget}
            </strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-indigo-600" />
          <span>
            Deadline:{" "}
            <strong className="text-gray-900 dark:text-white">
              {new Date(job.deadline).toLocaleDateString()}
            </strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheckIcon className="h-5 w-5 text-emerald-600" />
          <span>
            Status:{" "}
            <span className="text-emerald-600 font-bold capitalize">
              {job.status}
            </span>
          </span>
        </div>
      </div>

      {}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Task Description & Deliverables
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
          {job.description}
        </p>
      </div>
    </div>
  );
}
