import { Link, Outlet, createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
<<<<<<< HEAD

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

const navItems = [
  { to: "/dashboard", label: "Overview", icon: "📊" },
  { to: "/dashboard/meetings", label: "Meetings", icon: "🎥" },
  { to: "/dashboard/settings", label: "Settings", icon: "⚙️" },
];

function DashboardLayout() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("briefmate_token");
    router.navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-dvh">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-gray-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 dark:border-gray-800 dark:bg-gray-950 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-800">
            <Link to="/dashboard" className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
              BriefMate
            </Link>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="sidebar-link"
                activeProps={{ className: "sidebar-link-active" }}
                onClick={() => setSidebarOpen(false)}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-gray-200 p-4 dark:border-gray-800">
            <button onClick={handleLogout} className="sidebar-link w-full">
              <span>🚪</span>
              Log out
            </button>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3 lg:hidden dark:border-gray-800">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
            aria-label="Open sidebar"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">BriefMate</span>
          <div className="w-10" />
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
=======
export const Route = createFileRoute("/dashboard")({ component: DashboardLayout });
const navItems = [{to:"/dashboard",label:"Overview",icon:"📊"},{to:"/dashboard/meetings",label:"Meetings",icon:"🎥"},{to:"/dashboard/settings",label:"Settings",icon:"⚙️"}];
function DashboardLayout() {
  const router = useRouter(); const [sidebarOpen, setSidebarOpen]=useState(false);
  return <div className="flex min-h-dvh">
    {sidebarOpen&&<div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={()=>setSidebarOpen(false)}/>}
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-gray-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 dark:border-gray-800 dark:bg-gray-950 ${sidebarOpen?"translate-x-0":"-translate-x-full"}`}>
      <div className="flex h-full flex-col">
        <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-800"><Link to="/dashboard" className="text-xl font-bold text-indigo-600">BriefMate</Link></div>
        <nav className="flex-1 space-y-1 px-3 py-4">{navItems.map(i=><Link key={i.to} to={i.to} className="sidebar-link" activeProps={{className:"sidebar-link-active"}} onClick={()=>setSidebarOpen(false)}><span>{i.icon}</span>{i.label}</Link>)}</nav>
        <div className="border-t border-gray-200 p-4 dark:border-gray-800"><button onClick={()=>{localStorage.removeItem("briefmate_token");router.navigate({to:"/"})}} className="sidebar-link w-full"><span>🚪</span>Log out</button></div>
      </div>
    </aside>
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3 lg:hidden dark:border-gray-800">
        <button onClick={()=>setSidebarOpen(true)} className="rounded-lg p-2 text-gray-600 hover:bg-gray-100" aria-label="Open sidebar">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
        </button>
        <span className="text-lg font-bold text-indigo-600">BriefMate</span><div className="w-10"/>
      </header>
      <main className="flex-1 p-6"><Outlet /></main>
    </div>
  </div>;
}
>>>>>>> origin/feat/frontend-scaffold
