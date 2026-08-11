import { createFileRoute, redirect } from "@tanstack/react-router";

// The MVP is a pure HTML/CSS/vanilla-JS site served from /site/.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ href: "/site/index.html" });
  },
  component: () => null,
});
