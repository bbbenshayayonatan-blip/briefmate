import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/dashboard/meetings")({component:()=><div><h1 className="text-2xl font-bold text-gray-900 mb-8">Meetings</h1><div className="card text-center py-16"><span className="text-4xl">📂</span><p className="mt-4 text-gray-600">No meetings recorded yet.</p></div></div>});
