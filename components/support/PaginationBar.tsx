"use client";

import {
            ChevronDown,
  ChevronLeft,
        ChevronRight,
            ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import type { SupportPagination } from "@/types/support";








interface PaginationBarProps {
      pagination?: SupportPagination;
      pageSize: number;
          maxPageSize?: number;
    isFetching: boolean;
  onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
}





const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];



function getVisiblePages(current: number, total: number): (number | "ellipsis")[] {
          if (total <= 5) {


                return Array.from({ length: total }, (_, i) => i + 1);
            }
      const pages: (number | "ellipsis")[] = [];



        if (current <= 3) {
      pages.push(1, 2, 3, 4, "ellipsis", total);
          } else if (current >= total - 2) {
            pages.push(1, "ellipsis", total - 3, total - 2, total - 1, total);
    } else {
        pages.push(1, "ellipsis", current - 1, current, current + 1, "ellipsis", total);
          }


          return pages;
}







export function PaginationBar({
    pagination,
    pageSize,
    maxPageSize = 100,
        isFetching,
        onPageChange,
        onPageSizeChange,
}: PaginationBarProps) {
  const totalItems = pagination?.totalItems ?? 0;

    const totalPages = pagination?.totalPages ?? 0;


          const currentPage = pagination?.page ?? 1;




            const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
      const endIndex = Math.min(currentPage * pageSize, totalItems);
      const visiblePages = totalPages > 0 ? getVisiblePages(currentPage, totalPages) : [];


    const allowedPageSizes = PAGE_SIZE_OPTIONS.filter((size) => size <= maxPageSize);





            return (


              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs sm:text-sm text-slate-600">
              {totalItems > 0 ? (
                      <>
                        Showing{" "}
                            <span className="font-semibold text-slate-900">
                          {startIndex.toLocaleString()} – {endIndex.toLocaleString()}
                      </span>{" "}
                      of{" "}
                                <span className="font-semibold text-slate-900">
                          {totalItems.toLocaleString()}
                              </span>{" "}
                            requests
                        </>
                      ) : (
                            "Showing 0 requests"
              )}
                    </p>

              {totalPages > 0 && (
                        <nav
                      aria-label="Pagination"
                        className="flex flex-wrap items-center justify-center gap-1"
                  >




                        <button
                              type="button"
                            onClick={() => onPageChange(1)}
                                disabled={currentPage <= 1 || isFetching}
                              aria-label="First page"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                        >
                              <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
                  </button>


                      <button
                          type="button"
                        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                        disabled={!pagination?.hasPreviousPage || isFetching}
                                aria-label="Previous page"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                        >
                              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {visiblePages.map((entry, idx) =>
                          entry === "ellipsis" ? (
                                    <span
                                    key={`ellipsis-${idx}`}
                                      className="inline-flex h-8 min-w-[28px] items-center justify-center text-xs text-slate-400"
                                    aria-hidden="true"
                            >
                                        …
                                    </span>
                              ) : (
                              <button
                                    key={entry}
                                type="button"
                                        onClick={() => onPageChange(entry)}
                                  disabled={isFetching && entry === currentPage}
                              aria-current={entry === currentPage ? "page" : undefined}
                                className={`inline-flex h-8 min-w-[32px] items-center justify-center rounded-lg px-2 text-xs sm:text-sm font-semibold transition-colors ${
                                          entry === currentPage
                                              ? "bg-[#0E63E5] text-white shadow-xs"
                                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                  }`}
                                    >
                                        {entry.toLocaleString()}
                              </button>
                          )
                  )}

                            <button
                              type="button"
                        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                                disabled={!pagination?.hasNextPage || isFetching}
                              aria-label="Next page"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>




                        <button
                          type="button"
                      onClick={() => onPageChange(totalPages)}
                              disabled={currentPage >= totalPages || isFetching}
                            aria-label="Last page"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                        >
                        <ChevronsRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                  </nav>
                )}





          <div className="flex items-center justify-end gap-2">
              <label
                      htmlFor="rows-per-page"
                      className="text-xs sm:text-sm text-slate-600 whitespace-nowrap"
                        >
                  Rows per page:
                      </label>



                        <div className="relative">
                    <select
                                id="rows-per-page"
                      value={pageSize}
                      onChange={(e) => onPageSizeChange(Number(e.target.value))}
                        className="h-8 appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-7 text-xs sm:text-sm font-medium text-slate-800 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                        >
                              {allowedPageSizes.map((size) => (
                                    <option key={size} value={size}>
                                    {size}
                                  </option>
                                ))}
                      </select>
                    <ChevronDown
                        className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                        />
              </div>
          </div>
                </div>
          );
}

