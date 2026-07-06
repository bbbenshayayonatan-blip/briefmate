import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/dashboard/settings")({component:()=><div><h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1><div className="card text-center py-16"><span className="text-4xl">⚙️</span><p className="mt-4 text-gray-600">Settings coming soon.</p></div></div>});
