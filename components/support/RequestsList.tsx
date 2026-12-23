"use client";


import { useEffect, useMemo, useRef, useState } from "react";
import {
          AlertTriangle,
        Calendar,
    Check,
        ChevronRight,
  Clock,
          Copy,
      Eye,
          Inbox,
        List,
        Loader2,
          MoreVertical,
  RefreshCw,
        RotateCw,
          User,
} from "lucide-react";
import {
    CategoryRowIcon,
      PriorityBadge,
          StatusBadge
} from "@/components/support/Badges";
import { ApiError } from "@/lib/api";
import { formatUtcDateAndTime } from "@/lib/format";
import type {
    SortDirection,
    SupportMetadata,
    SupportRequestItem,
          SupportSortBy
} from "@/types/support";







interface SortOption {
      value: string;
      label: string;
        mobileLabel: string;
    sortBy: SupportSortBy;
      sortDirection: SortDirection;
}












const SORT_OPTIONS: SortOption[] = [
        {
              value: "createdAt:desc",
                label: "Creation Date (Newest)",
              mobileLabel: "Creation Date ↓",
          sortBy: "createdAt",
            sortDirection: "desc",
        },
  {
        value: "createdAt:asc",
        label: "Creation Date (Oldest)",
          mobileLabel: "Creation Date ↑",
              sortBy: "createdAt",
              sortDirection: "asc"
            },
      {
        value: "updatedAt:desc",
      label: "Updated Date (Newest)",
      mobileLabel: "Updated Date ↓",
      sortBy: "updatedAt",
        sortDirection: "desc",
    },
    {
      value: "updatedAt:asc",
              label: "Updated Date (Oldest)",
        mobileLabel: "Updated Date ↑",
        sortBy: "updatedAt",
                sortDirection: "asc"
      },
  {
                value: "priority:desc",
                label: "Priority (High to Low)",
            mobileLabel: "Priority ↓",
            sortBy: "priority",
              sortDirection: "desc",
    },
    {
              value: "priority:asc",
                label: "Priority (Low to High)",
                mobileLabel: "Priority ↑",
        sortBy: "priority",
          sortDirection: "asc",
    },
            {
          value: "reference:desc",
                label: "Reference (Z → A)",
      mobileLabel: "Reference ↓",
      sortBy: "reference",
            sortDirection: "desc"
          },
    {
              value: "reference:asc",
            label: "Reference (A → Z)",
      mobileLabel: "Reference ↑",
            sortBy: "reference",
            sortDirection: "asc"
    },
];







interface RequestsListProps {
  items: SupportRequestItem[];
  totalItems?: number;
    metadata?: SupportMetadata;
        isLoading: boolean;
          isFetching: boolean;
          isError: boolean;
    error: Error | null;
    failureCount: number;
  failureReason: Error | null;
          sortBy: SupportSortBy;
            sortDirection: SortDirection;
            onSortChange: (sortBy: SupportSortBy, sortDirection: SortDirection) => void;
  onSelectRequest: (id: string) => void;
            onRetry: () => void;
    onResetFilters: () => void;
      hasActiveFilters: boolean;
          pageSize: number;
}










function useCountdown(initialSeconds: number | null, resetKey: string) {
        const [tick, setTick] = useState<{ key: string; remaining: number }>({
          key: resetKey,
        remaining: initialSeconds ?? 0,
        });



  const remaining =
          tick.key === resetKey ? tick.remaining : (initialSeconds ?? 0);




            useEffect(() => {
      const start = initialSeconds ?? 0;
                if (start <= 0) return;





            const interval = window.setInterval(() => {
              setTick((prev) => {
                      const current = prev.key === resetKey ? prev.remaining : start;
                    return {
                          key: resetKey,
                            remaining: current > 1 ? current - 1 : 0,
                      };
                });
                }, 1000);




              return () => window.clearInterval(interval);
        }, [initialSeconds, resetKey]);



          return remaining;
}




export function RequestsList({
    items,
            totalItems,
    metadata,
  isLoading,
          isFetching,
          isError,
    error,
            failureCount,
            failureReason,
    sortBy,
          sortDirection,
            onSortChange,
            onSelectRequest,
        onRetry,
        onResetFilters,
      hasActiveFilters,
        pageSize,
}: RequestsListProps) {



            const [openMenuId, setOpenMenuId] = useState<string | null>(null);

          const [copiedId, setCopiedId] = useState<string | null>(null);
            const menuContainerRef = useRef<HTMLDivElement | null>(null);

      const statusLabelMap = useMemo(() => {



          const map = new Map<string, string>();
              metadata?.statuses.forEach((s) => map.set(s.value, s.label));
          return map;
      }, [metadata]);


      const priorityLabelMap = useMemo(() => {



            const map = new Map<string, string>();
                metadata?.priorities.forEach((p) => map.set(p.value, p.label));
              return map;
            }, [metadata]);



          useEffect(() => {
            if (!openMenuId) return;
              const handleOutside = (e: MouseEvent) => {



              if (
                    menuContainerRef.current &&
                  !menuContainerRef.current.contains(e.target as Node)
            ) {
                  setOpenMenuId(null);
                  }
        };
              document.addEventListener("mousedown", handleOutside);



          return () => document.removeEventListener("mousedown", handleOutside);
    }, [openMenuId]);





          const activeError = isError ? error : null;





          const apiError = activeError instanceof ApiError ? activeError : null;



          const retryingApiError =
            !isError && isFetching && failureCount > 0 && failureReason instanceof ApiError
                    ? failureReason
                    : null;


    const isRateLimit = apiError?.status === 429;





  const retryAfterInitial =
        isRateLimit
                ? (apiError.retryAfterSeconds ?? 5)
            : retryingApiError?.status === 429
                      ? (retryingApiError.retryAfterSeconds ?? 5)
                  : null;


    const countdown = useCountdown(
        retryAfterInitial,
      `${isError ? "err" : "retry"}-${failureCount}-${retryAfterInitial}`,
          );



    const currentSortValue = `${sortBy}:${sortDirection}`;





          const handleCopy = async (text: string, key: string) => {
      try {
                    await navigator.clipboard.writeText(text);
              setCopiedId(key);
                window.setTimeout(() => setCopiedId(null), 1500);
      } catch {
              }
      };



    return (
                <section aria-label="Support requests list" className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">

                        <div className="flex items-center gap-2">
                        <List
                              className="hidden sm:block h-5 w-5 text-slate-700"
                            aria-hidden="true"
                  />
                  <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                        Support Requests{" "}
                      <span className="font-bold text-[#0F172A]">
                            ({totalItems !== undefined ? totalItems.toLocaleString() : "…"})
                            </span>
                    </h2>
                          {isFetching && !isLoading && (
                            <span
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E63E5]"
                                aria-live="polite"
                        >
                                  <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                          Updating
                      </span>
                        )}
                </div>



                    <div className="flex items-center gap-2">
                      <label
                              htmlFor="requests-sort"
                              className="text-xs sm:text-sm font-medium text-slate-600"
                    >
                              Sort:
                    </label>
                  <select
                        id="requests-sort"
                          value={currentSortValue}
                      onChange={(e) => {


                            const found = SORT_OPTIONS.find(
                                    (opt) => opt.value === e.target.value,
                                );




                                    if (found) {
                                        onSortChange(found.sortBy, found.sortDirection);
                              }
                        }}
                      className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-colors focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                    >
                      {SORT_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                                {opt.label}
                                </option>
                          ))}
                    </select>
                    </div>
                </div>




              {retryingApiError && (



                <div
                            role="status"
                      aria-live="polite"
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs sm:text-sm text-amber-900"
                    >
                        <div className="flex items-center gap-2">
                              <Clock
                              className="h-4 w-4 shrink-0 text-amber-600 animate-pulse"
                              aria-hidden="true"
                          />
                              <span>
                                {retryingApiError.status === 429 ? (
                                    <>
                                      <strong>Rate limit reached (HTTP 429).</strong> Automatically
                                        retrying in{" "}
                                  <strong>{countdown > 0 ? `${countdown}s` : "a moment"}</strong>{" "}
                                  per <code>Retry-After</code> header…
                                  </>
                          ) : (
                              <>
                                      <strong>
                                            Temporary error (HTTP {retryingApiError.status}).
                                      </strong>{" "}
                                        Retrying request automatically…
                              </>
                              )}
                              </span>
                          </div>


                        <Loader2
                                className="h-4 w-4 animate-spin text-amber-700"
                        aria-hidden="true"
                    />
                        </div>
            )}





                  {isLoading ? (
                      <div aria-busy="true" aria-label="Loading support requests">




                      <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200/90 bg-white divide-y divide-slate-100">
                              {Array.from({ length: Math.min(pageSize, 8) }).map((_, i) => (
                                    <div
                                    key={i}
                                      className="flex items-center gap-4 px-4 py-3.5 animate-pulse"
                                    >



                                    <div className="w-36 space-y-1.5">
                                  <div className="h-3.5 w-28 rounded bg-slate-200" />





                                    <div className="h-3 w-24 rounded bg-slate-100" />
                                        </div>





                                  <div className="flex-1 space-y-1.5">
                                      <div className="h-3.5 w-44 rounded bg-slate-200" />

                                  <div className="h-3 w-36 rounded bg-slate-100" />
                              </div>


                                  <div className="h-3.5 w-32 rounded bg-slate-100" />



                                    <div className="h-6 w-20 rounded-md bg-slate-200" />





                              <div className="h-3.5 w-24 rounded bg-slate-100" />



                                  <div className="h-7 w-24 rounded-full bg-slate-200" />


                                <div className="h-6 w-12 rounded bg-slate-100" />
                                </div>
                                ))}
                        </div>





                            <div className="space-y-3 md:hidden">
                        {Array.from({ length: Math.min(pageSize, 5) }).map((_, i) => (

                                    <div
                                        key={i}
                                        className="flex gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 animate-pulse"
                            >




                                <div className="flex-1 space-y-3">
                                    <div className="flex items-center justify-between gap-2">



                                            <div className="space-y-1.5">




                                                  <div className="h-3.5 w-28 rounded bg-slate-200" />

                                              <div className="h-3 w-24 rounded bg-slate-100" />
                                          </div>


                                            <div className="h-5 w-16 rounded bg-slate-200" />



                                              <div className="h-6 w-20 rounded-full bg-slate-200" />
                                  </div>



                                    <div className="space-y-1.5">


                                      <div className="h-3.5 w-40 rounded bg-slate-200" />




                                        <div className="h-3 w-32 rounded bg-slate-100" />
                                  </div>


                                          <div className="h-3 w-48 rounded bg-slate-100" />
                                      </div>
                                </div>
                          ))}
                      </div>
                      </div>
              ) : isError ? (




              <div
                  role="alert"
                  className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-2xs"
                    >


                            <div
                              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
                              isRateLimit
                              ? "bg-amber-100 text-amber-700"
                                        : "bg-red-100 text-red-600"
                                }`}
                        >
                                {isRateLimit ? (
                                <Clock className="h-6 w-6" aria-hidden="true" />
                          ) : (
                                <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                        )}
                            </div>





                        <h3 className="text-base font-bold text-slate-900">
                        {isRateLimit
                            ? "Too Many Requests (HTTP 429)"
                                  : apiError?.status === 503
                              ? "Service Temporarily Unavailable (HTTP 503)"
                                        : "Unable to Load Support Requests"}
                    </h3>
                  <p className="mt-1.5 max-w-md text-sm text-slate-600">
                                {apiError?.message ??
                                    activeError?.message ??
                                  "An unexpected error occurred while fetching support requests."}
                    </p>
                            {isRateLimit && (
                        <p className="mt-2 text-xs font-medium text-amber-700">
                          {countdown > 0
                              ? `Server asked to wait via Retry-After header: ${countdown}s remaining.`
                              : "Rate limit cooldown finished. You can safely retry now."}
                        </p>
                            )}
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">




                              <button
                                  type="button"
                                  onClick={onRetry}
                              disabled={isRateLimit && countdown > 0}
                            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0E63E5] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0A52C4] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                        >
                                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                            <span>
                                {isRateLimit && countdown > 0
                                          ? `Retry in ${countdown}s`
                                      : "Try Again"}
                                    </span>
                          </button>
                        {hasActiveFilters && (
                          <button
                              type="button"
                                  onClick={onResetFilters}
                                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                          >
                                  <RotateCw className="h-4 w-4" aria-hidden="true" />
                              <span>Reset Filters</span>
                                  </button>
                            )}
                      </div>
              </div>
                  ) : items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-14 text-center shadow-2xs">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF4FC] text-[#0E63E5]">
                      <Inbox className="h-6 w-6" aria-hidden="true" />
                          </div>


                  <h3 className="text-base font-bold text-slate-900">
                        No support requests found
                          </h3>
                        <p className="mt-1 max-w-sm text-sm text-slate-500">
                            {hasActiveFilters
                                ? "Try adjusting or resetting your active search filters, date range, or category tabs."
                                : "There are currently no support requests available to display."}
                          </p>
                          {hasActiveFilters && (
                      <button
                                type="button"
                            onClick={onResetFilters}
                                className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-[#0E63E5] px-4 text-sm font-semibold text-white hover:bg-[#0A52C4]"
                      >
                          <RotateCw className="h-4 w-4" aria-hidden="true" />
                                    <span>Clear All Filters</span>
                      </button>
                        )}
                        </div>
            ) : (
              <div
                            className={`transition-opacity duration-150 ${
                          isFetching ? "opacity-65" : "opacity-100"
                      }`}
                        >
                            <div className="hidden md:block overflow-visible rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] divide-y divide-slate-100">
                                {items.map((item) => {


                                    const { date, time } = formatUtcDateAndTime(item.createdAt);






                          const isMenuOpen = openMenuId === item.id;

                              return (

                                  <div
                                      key={item.id}
                                  onClick={() => onSelectRequest(item.id)}
                                            onKeyDown={(e) => {



                                        if (e.key === "Enter" || e.key === " ") {
                                          e.preventDefault();
                                                    onSelectRequest(item.id);
                                          }
                                            }}
                                      tabIndex={0}
                                          role="button"
                                  aria-label={`View request ${item.reference}, ${item.title}, status ${statusLabelMap.get(item.status) ?? item.status}`}
                                      className="group flex cursor-pointer items-center gap-4 px-4 py-3 text-left transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-[#F7FAFF] focus:outline-none focus-visible:bg-[#F0F6FF] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E63E5]"
                                  >




                                    <div className="w-[152px] shrink-0">
                                        <div className="flex items-center gap-1.5">
                                                <span className="text-[13px] font-bold text-[#0E55CC] group-hover:underline">
                                                        Ref: {item.reference}
                                                    </span>
                                              {item.isUnread && (
                                              <span
                                                          className="h-2 w-2 shrink-0 rounded-full bg-[#0E63E5]"
                                                          title="Unread request"
                                                        aria-label="Unread"
                                                  />
                                            )}
                                          </div>




                                            <p className="mt-0.5 text-xs font-medium text-slate-600">
                                              PO: {item.poNumber}
                                        </p>
                                          </div>


                                      <div className="flex min-w-0 flex-1 items-center gap-3">



                                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50">
                                                  <CategoryRowIcon
                                                category={item.category}
                                                className="h-4 w-4"
                                            />
                                            </div>





                                                <div className="min-w-0">
                                            <p className="truncate text-sm font-bold text-[#0F172A]">
                                                        {item.title}
                                                  </p>
                                            <p className="truncate text-xs text-slate-500">
                                              {item.subtitle}
                                                  </p>
                                      </div>
                                          </div>



                                            <div className="flex w-[166px] shrink-0 items-center gap-1.5 text-xs text-slate-700">
                                            <Calendar
                                                  className="h-3.5 w-3.5 shrink-0 text-slate-500"
                                                  aria-hidden="true"
                                          />
                                            <span className="font-medium">{date}</span>
                                              <span className="text-slate-500">{time}</span>
                                    </div>

                                      <div className="flex w-[98px] shrink-0 justify-start">
                                      <PriorityBadge
                                            priority={item.priority}
                                              label={priorityLabelMap.get(item.priority)}
                                        />
                                        </div>




                                            <div className="flex w-[118px] shrink-0 items-center gap-1.5 text-xs text-slate-700">
                                        <User
                                                className="h-3.5 w-3.5 shrink-0 text-slate-500"
                                              aria-hidden="true"
                                              />
                                        <span className="truncate font-medium">
                                            {item.assignee?.displayName ?? "Unassigned"}
                                      </span>
                                        </div>



                                          <div className="flex w-[108px] shrink-0 justify-center">
                                              <StatusBadge
                                              status={item.status}
                                                    label={statusLabelMap.get(item.status)}
                                              />
                                            </div>


                                        <div
                                              className="relative flex shrink-0 items-center gap-1"
                                            onClick={(e) => e.stopPropagation()}
                                        ref={isMenuOpen ? menuContainerRef : undefined}
                                            >
                                        <button
                                              type="button"
                                              onClick={() => onSelectRequest(item.id)}
                                            aria-label={`View details for ${item.reference}`}
                                                    title="View details"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-[#E8EFFA] hover:text-[#0E63E5]"
                                            >
                                                  <Eye className="h-4 w-4" aria-hidden="true" />
                                      </button>



                                              <button
                                            type="button"
                                                    onClick={() =>
                                                      setOpenMenuId(isMenuOpen ? null : item.id)
                                            }
                                                  aria-label={`More actions for ${item.reference}`}
                                                  aria-expanded={isMenuOpen}
                                              aria-haspopup="menu"
                                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                                        >
                                          <MoreVertical className="h-4 w-4" aria-hidden="true" />
                                        </button>





                                                {isMenuOpen && (

                                                  <div
                                                    role="menu"
                                                className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg ring-1 ring-slate-900/5"
                                              >
                                                <button
                                                    type="button"
                                                          role="menuitem"
                                                            onClick={() => {
                                                            setOpenMenuId(null);
                                                      onSelectRequest(item.id);
                                                    }}
                                                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                              >
                                                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                                    View Details
                                                </button>





                                                        <button
                                                          type="button"
                                                      role="menuitem"
                                                  onClick={() =>
                                                                handleCopy(item.reference, `ref-${item.id}`)
                                                            }
                                                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                                >
                                                            {copiedId === `ref-${item.id}` ? (
                                                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                                                    ) : (
                                                            <Copy className="h-3.5 w-3.5" />
                                                      )}
                                                            Copy Reference
                                                </button>

                                              <button
                                                      type="button"
                                                      role="menuitem"
                                                  onClick={() =>
                                                        handleCopy(item.poNumber, `po-${item.id}`)
                                                  }
                                                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                              >
                                                    {copiedId === `po-${item.id}` ? (
                                                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                                                      ) : (
                                                        <Copy className="h-3.5 w-3.5" />
                                                        )}
                                                    Copy PO Number
                                              </button>
                                                  </div>
                                      )}
                                    </div>
                                        </div>
                          );
                        })}
                      </div>


                      <div className="space-y-3 md:hidden">
                              {items.map((item) => {


                                const { date, time } = formatUtcDateAndTime(item.createdAt);









                              return (
                                        <button
                                        key={item.id}
                                  type="button"
                                          onClick={() => onSelectRequest(item.id)}
                                        className="flex w-full gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 text-left shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors active:bg-[#F7FAFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5]"
                                      >





                                  <div className="min-w-0 flex-1 space-y-2">


                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0">

                                                        <div className="flex items-center gap-1.5">
                                                        <span className="truncate text-[13px] font-bold text-[#0E55CC]">
                                                                Ref: {item.reference}
                                                            </span>
                                                            {item.isUnread && (
                                                              <span
                                                            className="h-2 w-2 shrink-0 rounded-full bg-[#0E63E5]"
                                                                    aria-label="Unread"
                                                              />
                                                        )}
                                                    </div>

                                                      <p className="text-xs font-medium text-slate-600">
                                                          PO: {item.poNumber}
                                                        </p>
                                              </div>

                                                    <div className="flex shrink-0 items-center gap-1.5">
                                                  <PriorityBadge
                                                      priority={item.priority}
                                                      label={priorityLabelMap.get(item.priority)}
                                                      />
                                                    <StatusBadge
                                                    status={item.status}
                                                            label={statusLabelMap.get(item.status)}
                                                  />
                                          </div>
                                          </div>

                                        <div className="flex items-center justify-between gap-2">




                                                    <div className="flex min-w-0 items-center gap-2.5">
                                                      <CategoryRowIcon
                                                    category={item.category}
                                                          className="h-4 w-4 shrink-0"
                                                        />
                                                <div className="min-w-0">
                                                  <p className="truncate text-sm font-bold text-[#0F172A]">
                                                                {item.title}
                                                            </p>
                                                          <p className="truncate text-xs text-slate-500">
                                                      {item.subtitle}
                                                          </p>
                                                    </div>
                                              </div>


                                                  <ChevronRight
                                              className="h-4 w-4 shrink-0 text-slate-400"
                                              aria-hidden="true"
                                              />
                                            </div>


                                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-slate-600">
                                                <span className="inline-flex items-center gap-1.5">
                                              <Calendar
                                                        className="h-3.5 w-3.5 text-slate-400"
                                                  aria-hidden="true"
                                                        />
                                                    <span>{date}</span>
                                                        <span className="text-slate-500">{time}</span>
                                            </span>
                                                    <span className="text-slate-300" aria-hidden="true">
                                                    |
                                            </span>
                                                  <span className="inline-flex items-center gap-1">
                                                      <User
                                                  className="h-3.5 w-3.5 text-slate-400"
                                                          aria-hidden="true"
                                              />
                                                <span>{item.assignee?.displayName ?? "Unassigned"}</span>
                                              </span>
                                      </div>
                                            </div>
                                  </button>
                            );
                            })}
                        </div>
                </div>
          )}
              </section>
    );
}





