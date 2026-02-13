import { QueryClientConfig } from "@tanstack/react-query";

export const queryDefaults: QueryClientConfig["defaultOptions"] = {
  queries: {
    staleTime: 30_000,
    gcTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    retry: 2,
  },
};
