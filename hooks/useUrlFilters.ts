"use client";





import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
          DEFAULT_FILTERS,
            parseFiltersFromSearchParams,
      serializeFiltersToUrlParams,
} from "@/lib/url-filters";
import type { SupportQueryFilters } from "@/types/support";

export function useUrlFilters() {


      const router = useRouter();

        const pathname = usePathname();

    const searchParams = useSearchParams();

        const filters = useMemo(
              () => parseFiltersFromSearchParams(new URLSearchParams(searchParams.toString())),
                [searchParams],
            );


            const replaceFilters = useCallback(
                (next: SupportQueryFilters) => {




                    const nextParams = serializeFiltersToUrlParams(next);


              const nextQuery = nextParams.toString();
                  const currentQuery = searchParams.toString();



                  if (nextQuery === currentQuery) return;


          const url = nextQuery ? `${pathname}?${nextQuery}` : pathname;
          router.replace(url, { scroll: false });
          },
                [pathname, router, searchParams],
  );





  const updateFilters = useCallback(
      (
              patch: Partial<SupportQueryFilters>,
                    options?: { resetPage?: boolean }
              ) => {
          const shouldResetPage = options?.resetPage ?? true;




                    const merged: SupportQueryFilters = {
                        ...filters,
              ...patch,
              page: shouldResetPage ? 1 : (patch.page ?? filters.page),
                };
                    replaceFilters(merged);
        },
      [filters, replaceFilters],
        );


    const resetFilters = useCallback(() => {
            replaceFilters({
          ...DEFAULT_FILTERS,
                  pageSize: filters.pageSize,
              scenario: filters.scenario
            });
      }, [filters.pageSize, filters.scenario, replaceFilters]);

      return {
              filters,
        updateFilters,
                replaceFilters,
            resetFilters
          };
}




