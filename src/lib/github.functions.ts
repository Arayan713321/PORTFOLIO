import { createServerFn } from "@tanstack/react-start";

export const getGithubSnapshot = createServerFn({ method: "GET" }).handler(async () => {
  const { fetchGithubSnapshot } = await import("./github.server");
  return fetchGithubSnapshot();
});