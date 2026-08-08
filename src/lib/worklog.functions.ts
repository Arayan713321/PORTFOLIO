import { createServerFn } from "@tanstack/react-start";

export const getWorkLog = createServerFn({ method: "GET" }).handler(async () => {
  const { fetchWorkLog } = await import("./worklog.server");
  return fetchWorkLog();
});