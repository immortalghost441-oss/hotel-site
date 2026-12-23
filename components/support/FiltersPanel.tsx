"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
    Calendar,
  ChevronDown,
            ChevronUp,
            RotateCw,
    Search,
      SlidersHorizontal,
      X,
} from "lucide-react";
import { formatShortDate } from "@/lib/format";
import type {
      MetadataOption,
            SupportCategoryValue,
      SupportMetadata,
  SupportPriorityValue
} from "@/types/support";




interface FiltersPanelProps {
            metadata?: SupportMetadata;
  activeCategory?: SupportCategoryValue;
          fromDate: string;
        toDate: string;
      reference: string;
        priority: SupportPriorityValue | "";
  type: string;
        onFromDateChange: (value: string) => void;
    onToDateChange: (value: string) => void;
        onReferenceChange: (value: string) => void;
            onPriorityChange: (value: SupportPriorityValue | "") => void;
          onTypeChange: (value: string) => void;
  onSearchSubmit: () => void;
          onReset: () => void;
  hasActiveFilters: boolean;
}




export function FiltersPanel({
      metadata,
          activeCategory,
      fromDate,
        toDate,
        reference,
          priority,
            type,
  onFromDateChange,
        onToDateChange,
      onReferenceChange,
        onPriorityChange,
          onTypeChange,
            onSearchSubmit,
    onReset,
      hasActiveFilters,
}: FiltersPanelProps) {
            const [isOpen, setIsOpen] = useState(true);

    const [datePopoverOpen, setDatePopoverOpen] = useState(false);

          const dateContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (!datePopoverOpen) return;
            const handleOutside = (e: MouseEvent) => {



            if (
              dateContainerRef.current &&
                !dateContainerRef.current.contains(e.target as Node)
            ) {
                        setDatePopoverOpen(false);
              }
              };

            const handleKey = (e: KeyboardEvent) => {
              if (e.key === "Escape") setDatePopoverOpen(false);
            };
          document.addEventListener("mousedown", handleOutside);
            window.addEventListener("keydown", handleKey);



      return () => {
                  document.removeEventListener("mousedown", handleOutside);
                  window.removeEventListener("keydown", handleKey);
              };
          }, [datePopoverOpen]);


  const availableTypes: MetadataOption[] = useMemo(() => {
                if (!metadata) return [];
        if (activeCategory) {




              const match = metadata.categories.find((c) => c.value === activeCategory);


            return match?.types ?? [];
      }



      const seen = new Map<string, MetadataOption>();
              for (const cat of metadata.categories) {
              for (const t of cat.types) {


                    if (!seen.has(t.value)) {
                            seen.set(t.value, t);
                        }
            }
          }
              return Array.from(seen.values());
            }, [metadata, activeCategory]);


            const priorities = metadata?.priorities ?? [];



  const hasDateFilter = Boolean(fromDate || toDate);





    return (
              <section
                    aria-label="Filter support requests"
          className="rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
      >

                  <button
                  type="button"
              onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                    aria-controls="support-filters-body"
                      className={`flex w-full items-center justify-between bg-[#EEF4FC]/85 px-4 py-2.5 text-left transition-colors hover:bg-[#E6EFFB] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E63E5] ${
                          isOpen ? "rounded-t-xl" : "rounded-xl"
                      }`}
          >
                      <span className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                          <SlidersHorizontal
                            className="h-4 w-4 text-slate-700"
                      aria-hidden="true"
                  />
                        <span>Filters</span>
                    {hasActiveFilters && (
                        <span
                              className="inline-flex h-2 w-2 rounded-full bg-[#0E63E5]"
                          aria-label="Active filters applied"
                        />
                            )}
                    </span>
                    {isOpen ? (
                            <ChevronUp className="h-4 w-4 text-slate-600" aria-hidden="true" />
              ) : (
                    <ChevronDown className="h-4 w-4 text-slate-600" aria-hidden="true" />
                        )}
                </button>

                {isOpen && (
                      <form
                      id="support-filters-body"
                        onSubmit={(e) => {
                        e.preventDefault();
                                setDatePopoverOpen(false);
                            onSearchSubmit();
                      }}
                    className="space-y-3.5 p-4"
              >




                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div className="relative min-w-0" ref={dateContainerRef}>
                          <label
                                    htmlFor="filter-date-trigger"
                                    className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-slate-800"
                              >
                                      Creation Date
                                    </label>
                                  <div className="relative flex items-center">
                                      <button
                                  id="filter-date-trigger"
                                        type="button"
                                            onClick={() => setDatePopoverOpen((prev) => !prev)}
                                          aria-expanded={datePopoverOpen}
                                        aria-haspopup="dialog"
                                      className={`flex h-10 w-full items-center gap-2 rounded-lg border bg-white px-2.5 sm:px-3 text-left text-xs sm:text-sm transition-colors focus:outline-none focus-visible:border-[#0E63E5] focus-visible:ring-2 focus-visible:ring-[#0E63E5]/15 ${
                                          datePopoverOpen
                                          ? "border-[#0E63E5] ring-2 ring-[#0E63E5]/15"
                                                  : "border-slate-200 hover:border-slate-300"
                                        } ${hasDateFilter ? "pr-8" : ""}`}
                                    >
                                            <Calendar
                                              className="h-4 w-4 shrink-0 text-slate-500"
                                          aria-hidden="true"
                                      />
                                          <span className="truncate">
                                        {hasDateFilter ? (
                                            <span className="font-medium text-slate-800">
                                                        {fromDate ? formatShortDate(fromDate) : "Any"} –{" "}
                                                    {toDate ? formatShortDate(toDate) : "Any"}
                                          </span>
                                        ) : (
                                                    <span className="text-slate-500">
                                                        From Date &nbsp;–&nbsp; To Date
                                                  </span>
                                          )}
                                  </span>
                                  </button>
                                      {hasDateFilter && (
                                  <button
                                                type="button"
                                      onClick={() => {
                                                  onFromDateChange("");
                                                onToDateChange("");
                                            }}
                                                aria-label="Clear date range"
                                      className="absolute right-2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                                          >
                                                <X className="h-3.5 w-3.5" />
                                  </button>
                              )}
                          </div>

                            {datePopoverOpen && (



                                <div
                                            role="dialog"
                                            aria-label="Select creation date range"
                                          className="absolute left-0 top-full z-30 mt-1.5 w-[290px] sm:w-[360px] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl ring-1 ring-slate-900/5"
                                    >
                                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                              <div>
                                                <label
                                                    htmlFor="filter-from-date"
                                                  className="mb-1 block text-xs font-semibold text-slate-700"
                                            >
                                                    From Date
                                                </label>
                                                  <input
                                                      id="filter-from-date"
                                                      type="date"
                                                  value={fromDate}
                                                      min={metadata?.dateRange.from}
                                                  max={toDate || metadata?.dateRange.to}
                                                        onChange={(e) => onFromDateChange(e.target.value)}
                                                      className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs sm:text-sm text-slate-800 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                                    />
                                      </div>





                                              <div>
                                                <label
                                                        htmlFor="filter-to-date"
                                                  className="mb-1 block text-xs font-semibold text-slate-700"
                                                  >
                                                        To Date
                                                  </label>
                                                  <input
                                                  id="filter-to-date"
                                                  type="date"
                                                value={toDate}
                                                    min={fromDate || metadata?.dateRange.from}
                                                  max={metadata?.dateRange.to}
                                                        onChange={(e) => onToDateChange(e.target.value)}
                                                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs sm:text-sm text-slate-800 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                              />
                                            </div>
                                          </div>
                                      {metadata?.dateRange && (
                                            <p className="mt-2.5 text-[11px] text-slate-500">
                                          Available range:{" "}
                                                  <span className="font-medium text-slate-700">
                                                {formatShortDate(metadata.dateRange.from)} –{" "}
                                                {formatShortDate(metadata.dateRange.to)}
                                                </span>{" "}
                                                (UTC)
                                            </p>
                                            )}



                                        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                                      <button
                                            type="button"
                                          onClick={() => {
                                              onFromDateChange("");
                                                    onToDateChange("");
                                          }}
                                          className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                                            >
                                          Clear dates
                                        </button>


                                          <button
                                                    type="button"
                                                onClick={() => setDatePopoverOpen(false)}
                                                    className="rounded-lg bg-[#0E63E5] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0A52C4]"
                                          >
                                                Done
                                        </button>
                                    </div>
                              </div>
                          )}
                        </div>


                                <div className="min-w-0">
                          <label
                                        htmlFor="filter-reference"
                                      className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-slate-800"
                              >
                                      <span className="hidden sm:inline">Reference (SR / PO)</span>
                                        <span className="sm:hidden">Reference</span>
                                    </label>
                                <div className="relative">
                                      <Search
                                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                                        aria-hidden="true"
                                    />
                                    <input
                                    id="filter-reference"
                                          type="text"
                                      value={reference}
                                  onChange={(e) => onReferenceChange(e.target.value)}
                                            placeholder="Enter Reference / PO Number (e.g. SR00000001, PO13600001)"
                                  className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-8 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                              />
                                    {reference && (
                                        <button
                                                type="button"
                                          onClick={() => onReferenceChange("")}
                                                aria-label="Clear reference search"
                                              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                                          >
                                              <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                              </div>
                      </div>
                      </div>

                          <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:items-end md:gap-4">



                          <div className="md:col-span-3">
                              <label
                                htmlFor="filter-priority"
                                className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-slate-800"
                          >
                                      Priority
                              </label>
                                <div className="relative">
                                      <select
                                  id="filter-priority"
                                  value={priority}
                                      onChange={(e) =>
                                        onPriorityChange(e.target.value as SupportPriorityValue | "")
                                            }
                                      className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-9 text-xs sm:text-sm text-slate-800 transition-colors focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                      >
                                        <option value="">All Priorities</option>
                                    {priorities.map((p) => (
                                            <option key={p.value} value={p.value}>
                                                    {p.label}
                                      </option>
                                          ))}
                                </select>
                                      <ChevronDown
                                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                                            aria-hidden="true"
                              />
                              </div>
                                </div>


                      <div className="md:col-span-4">
                          <label
                                  htmlFor="filter-type"
                              className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-slate-800"
                          >
                                  Type
                              </label>


                          <div className="relative">
                                    <select
                                      id="filter-type"
                                            value={type}
                                    onChange={(e) => onTypeChange(e.target.value)}
                                        className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-9 text-xs sm:text-sm text-slate-800 transition-colors focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                        >
                                  <option value="">All Types</option>
                                        {availableTypes.map((t) => (
                                                <option key={t.value} value={t.value}>
                                              {t.label}
                                            </option>
                                    ))}
                                  </select>
                              <ChevronDown
                                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                                  aria-hidden="true"
                                        />
                          </div>
                        </div>

                        <div className="col-span-2 grid grid-cols-2 gap-3 md:col-span-5 md:flex md:justify-end">



                              <button
                                type="submit"
                              className="inline-flex h-10 md:min-w-[140px] items-center justify-center gap-2 rounded-lg bg-[#0E63E5] px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0A52C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5] focus-visible:ring-offset-1"
                          >
                                  <Search className="h-4 w-4" aria-hidden="true" />
                                    <span>Search</span>
                            </button>





                                <button
                                      type="button"
                                    onClick={() => {
                                      setDatePopoverOpen(false);
                                          onReset();
                                      }}
                                className="inline-flex h-10 md:min-w-[136px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5] focus-visible:ring-offset-1"
                              >
                                <RotateCw className="h-4 w-4" aria-hidden="true" />
                                    <span>Reset</span>
                            </button>
                        </div>
                  </div>
              </form>
                    )}
      </section>
      );
}





