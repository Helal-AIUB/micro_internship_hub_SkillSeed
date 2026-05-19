"use client";
import { useEffect, useState } from "react";
import axios from "axios";

interface Application {
  applicationId: string;
  coverLetter: string;
  status: "pending" | "active" | "approved" | "rejected" | string;
  job?: {
    title: string;
    companyName?: string;
  };
}

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyApplications = async () => {
      try {
        const userData = localStorage.getItem("user");
        let employeeId = "d39f3863-b80d-4969-8cbf-e59b172f300f";

        if (userData) {
          const parsed = JSON.parse(userData);
          employeeId = parsed.userId || parsed.employeeId || employeeId;
        }

        const response = await axios.get(
          `http://localhost:3000/applications/employee/${employeeId}`,
        );
        setApplications(response.data || []);
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyApplications();
  }, []);

  return (
    <div className="space-y-6">
      {}
      <div>
        <h1 className="text-2xl font-bold text-white">My Applications</h1>
        <p className="text-sm text-slate-400 mt-1">
          Review and track the status of all your submitted micro-internship
          applications.
        </p>
      </div>

      {}
      {loading ? (
        <div className="text-center py-10 text-slate-400 animate-pulse">
          Loading your applications...
        </div>
      ) : applications.length === 0 ? (
        <div className="bg-[#1e293b]/20 border border-slate-800 rounded-xl p-12 text-center">
          <p className="text-slate-400 text-base">
            You haven't applied to any tasks yet.
          </p>
        </div>
      ) : (
        <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/40 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="px-6 py-4">Application ID</th>
                  <th className="px-6 py-4">Cover Letter</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300 text-sm">
                {applications.map((app) => (
                  <tr
                    key={app.applicationId}
                    className="hover:bg-slate-800/20 transition-colors"
                  >
                    {}
                    <td className="px-6 py-4 font-mono text-xs text-indigo-400">
                      {app.applicationId.substring(0, 8)}...
                      {app.applicationId.substring(
                        app.applicationId.length - 4,
                      )}
                    </td>

                    {}
                    <td className="px-6 py-4 max-w-xs truncate text-slate-300">
                      {app.coverLetter || (
                        <span className="text-slate-500 italic">
                          No cover letter attached
                        </span>
                      )}
                    </td>

                    {}
                    <td className="px-6 py-4 text-center">
                      {app.status === "pending" ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          Pending Review
                        </span>
                      ) : app.status === "approved" ||
                        app.status === "active" ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Approved
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          Rejected
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
