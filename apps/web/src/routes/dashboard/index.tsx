import { createFileRoute } from "@tanstack/react-router";
<<<<<<< HEAD
import { useState } from "react";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardOverview,
});

function DashboardOverview() {
  const [greeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{greeting}</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Here's your meeting activity overview.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Meetings</h3>
            <span className="text-2xl">🎥</span>
          </div>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">0</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">No meetings recorded yet</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Summaries Ready</h3>
            <span className="text-2xl">📝</span>
          </div>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">0</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">Ready to view</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Action Items</h3>
            <span className="text-2xl">✅</span>
          </div>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">0</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">Pending follow-ups</p>
        </div>
      </div>

      <div className="mt-10">
        <div className="card text-center py-16">
          <span className="text-5xl">🎙️</span>
          <h2 className="mt-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
            No meetings yet
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Connect your Zoom account and start recording to see your summaries here.
          </p>
          <button className="btn-primary mt-6">Connect Zoom</button>
        </div>
      </div>
    </div>
  );
}
=======
export const Route = createFileRoute("/dashboard/")({ component: DashboardOverview });
function DashboardOverview() {
  const g=new Date().getHours()<12?"Good morning":new Date().getHours()<17?"Good afternoon":"Good evening";
  return <div>
    <div className="mb-8"><h1 className="text-2xl font-bold text-gray-900">{g}</h1><p className="mt-1 text-sm text-gray-600">Here's your meeting activity overview.</p></div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[{l:"Total Meetings",i:"🎥",v:"0",s:"No meetings recorded yet"},{l:"Summaries Ready",i:"📝",v:"0",s:"Ready to view"},{l:"Action Items",i:"✅",v:"0",s:"Pending follow-ups"}].map(s=><div key={s.l} className="card"><div className="flex items-center justify-between"><h3 className="text-sm font-medium text-gray-600">{s.l}</h3><span className="text-2xl">{s.i}</span></div><p className="mt-2 text-3xl font-bold text-gray-900">{s.v}</p><p className="mt-1 text-xs text-gray-500">{s.s}</p></div>)}
    </div>
    <div className="mt-10"><div className="card text-center py-16"><span className="text-5xl">🎙️</span><h2 className="mt-4 text-lg font-semibold text-gray-900">No meetings yet</h2><p className="mt-2 text-sm text-gray-600">Connect your Zoom account and start recording to see your summaries here.</p><button className="btn-primary mt-6">Connect Zoom</button></div></div>
  </div>;
}
>>>>>>> origin/feat/frontend-scaffold
