import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/clients")({
  beforeLoad: () => {
    throw redirect({ to: "/work", statusCode: 301 });
  },
});
