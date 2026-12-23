"use client";




import { useQuery } from "@tanstack/react-query";
import { ApiError, fetchSupportRequestDetail } from "@/lib/api";
import type { ApiScenario } from "@/types/support";








export function useSupportRequestDetail(
          id: string | null,
      scenario?: ApiScenario
) {


        return useQuery({
        queryKey: ["support", "request-detail", id, scenario ?? "normal"] as const,
        queryFn: ({ signal }) => {
            if (!id) {
                throw new Error("Request ID is required");
                  }
                  return fetchSupportRequestDetail(id, scenario, signal);
              },
                enabled: Boolean(id),
      staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
                retry: (failureCount, error) => {
              if (error instanceof ApiError) {
                if (error.status === 429 || error.status >= 500) {



                        return failureCount < 1;
                  }
                      return false;
                  }

                  return failureCount < 1;
        },
              retryDelay: (attempt, error) => {
                if (
                    error instanceof ApiError &&
                    error.status === 429 &&
                        error.retryAfterSeconds !== null
          ) {
                return Math.max(1, error.retryAfterSeconds) * 1000;
                    }
                  return Math.min(1000 * 2 ** attempt, 5000);
      },
    });
}

