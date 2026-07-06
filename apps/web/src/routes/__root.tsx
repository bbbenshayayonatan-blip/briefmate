import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({ meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }, { title: "BriefMate — Zoom meeting summaries, AI-powered" }, { name: "description", content: "Record your Zoom meetings and get AI-powered summaries." }], links: [{ rel: "stylesheet", href: appCss }] }),
  notFoundComponent: () => <div className="flex min-h-dvh items-center justify-center"><h1 className="text-4xl font-bold text-gray-900">404</h1><p className="text-gray-600">Page not found</p><a href="/" className="text-indigo-600">Go home</a></div>,
  component: RootComponent,
});

function RootComponent() { return <RootDocument><Outlet /></RootDocument>; }
function RootDocument({ children }: { children: ReactNode }) { return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>; }
