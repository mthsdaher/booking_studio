import { QueryClient } from "@tanstack/react-query";
import { apiFetch } from "./api";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const [path, params] = queryKey;
        if (typeof path !== "string") {
          throw new Error("Query keys must use string paths");
        }

        const searchParams =
          params && typeof params === "object"
            ? `?${new URLSearchParams(params as Record<string, string>).toString()}`
            : "";

        return apiFetch(`${path}${searchParams}`);
      },
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60, // 1 minute
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
