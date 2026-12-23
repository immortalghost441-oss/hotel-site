"use client";





import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ApiError, fetchSupportRequests } from "@/lib/api";
import type { SupportQueryFilters } from "@/types/support";






export function getSupportRequestsQueryKey(filters: SupportQueryFilters) {
        return [
          "support",
            "requests",
        {
                    category: filters.category ?? null,
                  status: filters.status ?? null,
                  unread: filters.unread === true ? true : null,
            priority: filters.priority ?? null,
            type: filters.type ?? null,
              reference: filters.reference?.trim() || null,
                fromDate: filters.fromDate ?? null,
                  toDate: filters.toDate ?? null,
                    page: filters.page,
                    pageSize: filters.pageSize,
            sortBy: filters.sortBy,
                  sortDirection: filters.sortDirection,
              scenario: filters.scenario ?? "normal"
        }
      ] as const;
}




export function useSupportRequests(filters: SupportQueryFilters) {
      const isForcedErrorScenario =
        filters.scenario === "error" || filters.scenario === "rate_limit";



        return useQuery({
              queryKey: getSupportRequestsQueryKey(filters),
      queryFn: ({ signal }) => fetchSupportRequests(filters, signal),
                placeholderData: isForcedErrorScenario ? undefined : keepPreviousData,
            staleTime: 30 * 1000,
        refetchOnWindowFocus: false,
      retry: (failureCount, error) => {


                    if (error instanceof ApiError) {
                        if (error.status === 429) {
                      return failureCount < 1;
                }
                      if (error.status >= 500) {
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




                    return Math.min(1000 * 2 ** attempt, 6000);
          }
          });
}





