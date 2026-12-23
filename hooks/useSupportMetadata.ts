"use client";




import { useQuery } from "@tanstack/react-query";
import { ApiError, fetchSupportMetadata } from "@/lib/api";






export const SUPPORT_METADATA_QUERY_KEY = ["support", "metadata"] as const;






export function useSupportMetadata() {
        return useQuery({
        queryKey: SUPPORT_METADATA_QUERY_KEY,
            queryFn: ({ signal }) => fetchSupportMetadata(signal),
              staleTime: 10 * 60 * 1000,
              gcTime: 30 * 60 * 1000,
                retry: (failureCount, error) => {




              if (error instanceof ApiError && error.status >= 400 && error.status < 500 && error.status !== 429) {
                    return false;
                    }


                    return failureCount < 2;
              },
              retryDelay: (attempt, error) => {



                  if (error instanceof ApiError && error.status === 429 && error.retryAfterSeconds !== null) {


                      return Math.max(1, error.retryAfterSeconds) * 1000;
                    }



                  return Math.min(1000 * 2 ** attempt, 8000);
              },
    });
}


