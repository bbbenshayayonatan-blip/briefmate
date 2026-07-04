import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/meetings")({
  component: MeetingsPage,
});

function MeetingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Meetings</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Browse your recorded meetings and summaries.
        </p>
      </div>
      <div className="card text-center py-16">
        <span className="text-4xl">📂</span>
        <p className="mt-4 text-gray-600 dark:text-gray-400">No meetings recorded yet.</p>
      </div>
    </div>
  );
}