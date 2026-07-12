<<<<<<< HEAD
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
=======
import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
>>>>>>> origin/feat/frontend-scaffold
import type { ReactNode } from "react";
import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
<<<<<<< HEAD
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BriefMate — Zoom meeting summaries, AI-powered" },
      { name: "description", content: "Record your Zoom meetings and get AI-powered summaries, transcripts, and action items." },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  notFoundComponent: () => (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">404</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Page not found</p>
        <a href="/" className="mt-4 inline-block text-indigo-600 hover:text-indigo-500">Go home</a>
      </div>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
=======
  head: () => ({ meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }, { title: "BriefMate — Zoom meeting summaries, AI-powered" }, { name: "description", content: "Record your Zoom meetings and get AI-powered summaries." }], links: [{ rel: "stylesheet", href: appCss }] }),
  notFoundComponent: () => <div className="flex min-h-dvh items-center justify-center"><h1 className="text-4xl font-bold text-gray-900">404</h1><p className="text-gray-600">Page not found</p><a href="/" className="text-indigo-600">Go home</a></div>,
  component: RootComponent,
});

function RootComponent() { return <RootDocument><Outlet /></RootDocument>; }
function RootDocument({ children }: { children: ReactNode }) { return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>; }
>>>>>>> origin/feat/frontend-scaffold
