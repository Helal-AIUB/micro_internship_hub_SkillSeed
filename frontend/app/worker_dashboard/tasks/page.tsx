
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
  MagnifyingGlassIcon,
  BriefcaseIcon,
  CalendarIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Job {
  jobId: string;
  title: string;
  description: string;
  budget: number;
  deadline: string; 
  status: string; 
  companyId?: string | null;
}

export default function BrowseTasks() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:3000/jobs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setJobs(response.data);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load jobs from database.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // 🚀 Axios Call 2: POST
  const handleApply = async (jobId: string) => {
    setApplyingId(jobId);
    setError("");
    setSuccessMessage("");

    try {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setError("User session not found. Please log in again.");
        return;
      }
      const user = JSON.parse(storedUser);

      const currentEmployeeId = user.employeeId || user.id || user.userId;

      console.log("👉 Submitting Job UUID:", jobId);
      console.log("👉 Submitting Employee UUID:", currentEmployeeId);

      const response = await axios.post(
        "http://localhost:3000/applications",
        {
          jobId: jobId,
          employeeId: currentEmployeeId,
          status: "pending",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      console.log("🚀 Server Response:", response.data);
      setSuccessMessage("Application successfully stored in database!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err: any) {
      console.error("❌ Complete Axios Error Object:", err.response?.data);

      const backendMessage = err.response?.data?.message;
      if (backendMessage) {
        setError(
          Array.isArray(backendMessage) ? backendMessage[0] : backendMessage,
        );
      } else {
        setError(
          "Database Foreign Key Error: Employee identity mismatch between users and employees table.",
        );
      }
    } finally {
      setApplyingId(null);
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Available Tasks
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Find micro-internships and tasks that match your skills.
          </p>
        </div>

        {}
        <div className="relative max-w-md w-full sm:w-72">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        </div>
      </div>

      {}
      {error && (
        <div className="bg-red-50 text-red-700 border border-red-200 p-4 rounded-lg text-sm">
          {error}
        </div>
      )}
      {successMessage && (
        <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 p-4 rounded-lg text-sm font-semibold">
          {successMessage}
        </div>
      )}

      {}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-40 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl"></div>
          <div className="h-40 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl"></div>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No tasks found matching your search.
        </div>
      ) : (
        /* Layout: Site-by-site 2 Task */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.jobId}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm flex flex-col justify-between hover:border-indigo-500 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950/50 rounded-lg text-indigo-600 dark:text-indigo-400">
                      <BriefcaseIcon className="h-6 w-6" />
                    </div>
                    <div>
                      {}
                      <Link
                        href={`/worker_dashboard/tasks/${job.jobId}`}
                        className="font-bold text-lg text-gray-900 dark:text-white hover:text-indigo-600 transition-colors"
                      >
                        {job.title}
                      </Link>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Status:{" "}
                        <span className="text-emerald-600 font-semibold">
                          {job.status}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 line-clamp-2">
                  {job.description}
                </p>

                {}
                <div className="flex flex-wrap items-center gap-4 mt-4 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                    <CurrencyDollarIcon className="h-4 w-4" />
                    Budget: ${job.budget}
                  </div>
                  <div className="flex items-center gap-1">
                    <CalendarIcon className="h-4 w-4 text-gray-400" />
                    Deadline: {new Date(job.deadline).toLocaleDateString()}
                  </div>
                </div>
              </div>

              {}
              <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                <Link
                  href={`/worker_dashboard/tasks/${job.jobId}`}
                  className="px-3 py-1.5 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  View Details
                </Link>
                <button
                  onClick={() => handleApply(job.jobId)}
                  disabled={applyingId !== null}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-md text-xs font-bold shadow-sm transition-colors cursor-pointer disabled:bg-indigo-400"
                >
                  {applyingId === job.jobId ? "Applying..." : "Apply Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
