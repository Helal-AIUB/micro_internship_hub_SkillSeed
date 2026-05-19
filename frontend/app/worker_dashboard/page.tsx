"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    appliedTasks: 0,
    pendingReview: 0,
    completedTasks: 0,
  });

  const [userStatus, setUserStatus] = useState("pending");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // from localStorage bring user data
        const userData = localStorage.getItem("user");

        console.log("LocalStorage User =>", userData);

        if (!userData) {
          console.log("No user found in localStorage");
          return;
        }

        const parsed = JSON.parse(userData);

        console.log("Parsed User =>", parsed);

        //local storage statas set to state (default pending)
        if (parsed.status) {
          setUserStatus(parsed.status);
        }

        // retrieve employeeId
        const employeeId = parsed.userId || parsed.employeeId || parsed.id;

        console.log("Employee ID =>", employeeId);

        if (!employeeId) {
          console.log("Employee ID not found");
          return;
        }

        // API call
        const response = await axios.get(
          `http://localhost:3000/applications/stats/${employeeId}`,
        );

        console.log("API Response =>", response.data);

        // state update
        setStats({
          appliedTasks: response.data.appliedTasks || 2,
          pendingReview: response.data.pendingReview || 2,
          completedTasks: response.data.completedTasks || 0,
        });

        if (response.data.userStatus) {
          setUserStatus(response.data.userStatus);
        }
      } catch (error: any) {
        console.log("FULL ERROR =>", error);

        if (error.response) {
          console.log("STATUS =>", error.response.status);
          console.log("DATA =>", error.response.data);
        } else {
          console.log("MESSAGE =>", error.message);
        }
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      {}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-sm text-slate-400 mt-1">
            Track your tasks, submissions, and status updates here.
          </p>
        </div>

        {}
        <div className="flex items-center gap-2 self-start md:self-center bg-[#1e293b]/60 border border-slate-800 px-4 py-2 rounded-xl">
          <span className="text-xs font-medium text-slate-400">
            Account Status:
          </span>
          {userStatus === "approved" || userStatus === "verified" ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Verified Worker
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              Non-Verified
            </span>
          )}
        </div>
      </div>

      {}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {}
        <div className="bg-[#1e293b]/40 border border-slate-800 p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-400">Applied Tasks</p>
            <p className="text-4xl font-bold text-white mt-2">
              {stats.appliedTasks}
            </p>
          </div>
          <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          </div>
        </div>

        {}
        <div className="bg-[#1e293b]/40 border border-slate-800 p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-400">Pending Review</p>
            <p className="text-4xl font-bold text-white mt-2">
              {stats.pendingReview}
            </p>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>

        {}
        <div className="bg-[#1e293b]/40 border border-slate-800 p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-400">
              Completed Tasks
            </p>
            <p className="text-4xl font-bold text-white mt-2">
              {stats.completedTasks}
            </p>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-500">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      {}
      <div className="bg-[#1e293b]/30 border border-slate-800 p-6 rounded-xl">
        <h3 className="text-base font-semibold text-white mb-3">
          Quick Actions & Instructions
        </h3>
        <ul className="space-y-2 text-sm text-slate-400">
          <li className="flex items-start gap-2">
            <span>📍</span>
            <span>
              <strong>Browse Tasks:</strong> Go to the "Browse Tasks" tab to
              search and apply for active micro-internships that fit your
              skillset.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>📍</span>
            <span>
              <strong>Submission Guard:</strong> Ensure to double check your
              files before completing verification submissions. Reviewers will
              check your data logs live.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
