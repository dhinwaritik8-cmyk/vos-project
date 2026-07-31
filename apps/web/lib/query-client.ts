import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry(failureCount, error: any) {
        // Don't retry unauthorised or forbidden requests
        if (
          error?.response?.status === 401 ||
          error?.response?.status === 403
        ) {
          return false;
        }

        return failureCount < 2;
      },

      staleTime: 60 * 1000, // 1 minute

      gcTime: 5 * 60 * 1000, // 5 minutes

      refetchOnWindowFocus: false,

      refetchOnReconnect: true,

      refetchOnMount: true,
    },

    mutations: {
      retry: false,
    },
  },
});