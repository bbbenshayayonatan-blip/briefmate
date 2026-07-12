import { createFileRoute } from "@tanstack/react-router";
<<<<<<< HEAD

export const Route = createFileRoute("/dashboard/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Manage your account and integrations.
        </p>
      </div>
      <div className="card text-center py-16">
        <span className="text-4xl">⚙️</span>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Settings coming soon.</p>
      </div>
    </div>
  );
}
=======
export const Route = createFileRoute("/dashboard/settings")({component:()=><div><h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1><div className="card text-center py-16"><span className="text-4xl">⚙️</span><p className="mt-4 text-gray-600">Settings coming soon.</p></div></div>});
>>>>>>> origin/feat/frontend-scaffold
