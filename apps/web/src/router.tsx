import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
<<<<<<< HEAD

export function createRouter() {
  const router = createTanStackRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
    defaultNotFoundComponent: () => <p>Not found</p>,
  });
  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
=======
export function getRouter() {
  return createTanStackRouter({ routeTree, defaultPreload: "intent", scrollRestoration: true, defaultNotFoundComponent: () => <p>Not found</p> });
}
declare module "@tanstack/react-router" { interface Register { router: ReturnType<typeof getRouter> } }
>>>>>>> origin/feat/frontend-scaffold
