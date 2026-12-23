"use client";

import { useEffect, useRef, useState } from "react";
import {
    Bell,
          ChevronDown,
          FlaskConical,
    Headset,
    Menu,
            Search,
      X,
} from "lucide-react";
import type { ApiScenario } from "@/types/support";

const SCENARIO_LABELS: Record<ApiScenario, { label: string; desc: string }> = {
      normal: { label: "Normal", desc: "Standard live mock responses" },
            slow: { label: "Slow (2s)", desc: "2-second latency simulation" },
            empty: { label: "Empty", desc: "Empty result set (0 items)" },
  error: { label: "Error (503)", desc: "Service Unavailable simulation" },
            rate_limit: { label: "Rate Limit (429)", desc: "HTTP 429 with Retry-After" }
};


interface HeaderBarProps {
  searchValue: string;
          onSearchChange: (value: string) => void;
          onSearchSubmit: () => void;
        unreadCount?: number;
  isUnreadActive: boolean;
            onToggleUnread: () => void;
      scenario: ApiScenario;
        availableScenarios?: ApiScenario[];
  onScenarioChange: (scenario: ApiScenario) => void;
}







export function HeaderBar({
        searchValue,
            onSearchChange,
            onSearchSubmit,
        unreadCount,
          isUnreadActive,
            onToggleUnread,
            scenario,
        availableScenarios,
      onScenarioChange,
}: HeaderBarProps) {
            const searchInputRef = useRef<HTMLInputElement>(null);
            const [menuOpen, setMenuOpen] = useState(false);




    const [drawerOpen, setDrawerOpen] = useState(false);


          const menuRef = useRef<HTMLDivElement>(null);





          const scenarios: ApiScenario[] =
      availableScenarios && availableScenarios.length > 0
                ? availableScenarios
            : ["normal", "slow", "empty", "error", "rate_limit"];



          useEffect(() => {
            const handleKeyDown = (event: KeyboardEvent) => {
                if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                  event.preventDefault();
                searchInputRef.current?.focus();
                  }

              if (event.key === "Escape") {
                    setMenuOpen(false);
                  setDrawerOpen(false);
                }
                };
      window.addEventListener("keydown", handleKeyDown);





        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

        useEffect(() => {

              const handleClickOutside = (event: MouseEvent) => {
                if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                        setMenuOpen(false);
          }
        };

          if (menuOpen) {
              document.addEventListener("mousedown", handleClickOutside);
                }

            return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuOpen]);




        return (
      <>
                  <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white">
                <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-6">
                        <div className="flex items-center gap-3 min-w-0">
                        <button
                              type="button"
                                  onClick={() => setDrawerOpen(true)}
                                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5]"
                                  aria-label="Open navigation and test scenarios menu"
                              >
                                    <Menu className="h-5 w-5" aria-hidden="true" />
                          </button>

                                <div className="flex items-center gap-2.5 min-w-0">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center text-[#0F172A]">
                                      <Headset className="h-7 w-7 stroke-[2]" aria-hidden="true" />
                            </div>

                            <div className="min-w-0">
                              <h1 className="truncate text-lg sm:text-[21px] font-bold leading-tight tracking-tight text-[#0F172A]">
                                            Support Center
                                </h1>
                                        <p className="hidden sm:block truncate text-xs text-slate-500">
                                            Manage and track all your support requests
                                </p>
                                  </div>
                      </div>
                      </div>





                    <form
                        onSubmit={(e) => {
                                    e.preventDefault();
                          onSearchSubmit();
                              }}
                          className="hidden md:flex flex-1 max-w-[420px] items-center"
                        role="search"
                      aria-label="Quick search support requests"
                  >


                                <div className="relative w-full">
                              <Search
                              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                                      aria-hidden="true"
                          />
                              <input
                                      ref={searchInputRef}
                                      type="search"
                                value={searchValue}
                                      onChange={(e) => onSearchChange(e.target.value)}
                                placeholder="Search bookings, requests, customers..."
                                        aria-label="Search bookings, requests, customers"
                              className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFD] pl-10 pr-20 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-[#0E63E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                          />
                              {searchValue ? (




                                <button
                                          type="button"
                                          onClick={() => onSearchChange("")}
                                      aria-label="Clear quick search"
                                  className="absolute right-14 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-200/60 hover:text-slate-600"
                                    >
                                    <X className="h-3.5 w-3.5" />
                                        </button>
                              ) : null}
                                  <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-500 shadow-2xs">
                                      Ctrl + K
                            </kbd>
                      </div>
                            </form>




                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">


                                <button
                                type="button"
                                onClick={onToggleUnread}
                                    aria-pressed={isUnreadActive}
                                  aria-label={
                                        unreadCount !== undefined
                                      ? `Toggle unread requests filter (${unreadCount} unread)`
                                            : "Toggle unread requests filter"
                            }
                          title={
                                    unreadCount !== undefined
                                            ? `${unreadCount.toLocaleString()} unread requests — click to filter`
                                        : "Filter unread requests"
                              }
                                  className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5] ${
                                  isUnreadActive
                                          ? "bg-[#E3EEFF] text-[#0E63E5]"
                                    : "text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <Bell className="h-5 w-5" aria-hidden="true" />
                            {(unreadCount === undefined || unreadCount > 0) && (
                                  <span
                                            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"
                                    aria-hidden="true"
                                    />
                              )}
                            </button>

                        <div className="relative" ref={menuRef}>
                            <button
                                    type="button"
                              onClick={() => setMenuOpen((prev) => !prev)}
                                  aria-expanded={menuOpen}
                                      aria-haspopup="menu"
                                className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-1.5 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5]"
                                >
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F0FE] sm:bg-[#0E63E5] text-xs font-bold text-[#1E3A8A] sm:text-white">
                                      AN
                                  </span>
                                      <span className="hidden sm:flex flex-col items-start text-left leading-tight">
                                    <span className="text-sm font-semibold text-slate-900">
                                        Ali Navid
                                      </span>
                                      <span className="text-[11px] text-slate-500">Operations</span>
                                    </span>
                                  <ChevronDown
                                        className={`h-4 w-4 text-slate-500 transition-transform ${
                                                menuOpen ? "rotate-180" : ""
                                          }`}
                                          aria-hidden="true"
                                      />
                                  </button>


                            {menuOpen && (
                                  <div
                                      role="menu"
                                      aria-label="Account and API scenario options"
                                        className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-slate-900/5"
                                >
                                  <div className="border-b border-slate-100 px-2.5 py-2 mb-1.5">
                                          <p className="text-xs font-semibold text-slate-900">
                                                    Ali Navid
                                        </p>
                                            <p className="text-[11px] text-slate-500">
                                          Operations · Ababil B2B Support
                                                </p>
                                          </div>

                                          <div className="px-2.5 py-1">
                                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                                              API Test Scenario
                                              </p>
                                          </div>





                                        <div className="mt-1 space-y-0.5">
                                      {scenarios.map((item) => {
                                                  const info = SCENARIO_LABELS[item];
                                                const active = scenario === item;




                                                    return (


                                                <button
                                                    key={item}
                                                    type="button"
                                                        role="menuitemradio"
                                                            aria-checked={active}
                                                  onClick={() => {
                                                          onScenarioChange(item);
                                                        setMenuOpen(false);
                                                            }}
                                                      className={`flex w-full items-start justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                                                              active
                                                            ? "bg-[#EBF2FF] text-[#0E63E5]"
                                                                    : "text-slate-700 hover:bg-slate-50"
                                                            }`}
                                                      >
                                                            <span>
                                                      <span className="block text-xs font-semibold">
                                                            {info.label}
                                                              </span>
                                                          <span className="block text-[11px] text-slate-500">
                                                          {info.desc}
                                                          </span>
                                                      </span>
                                                      {active && (
                                                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0E63E5]" />
                                                        )}
                                                  </button>
                                          );
                                            })}
                                      </div>
                              </div>
                                  )}
                      </div>
                        </div>
              </div>
          </header>



                {drawerOpen && (
                        <div
                    className="fixed inset-0 z-50 flex"
                      role="dialog"
                      aria-modal="true"
                            aria-label="Navigation and API Scenarios"
                  >
                        <div
                                className="fixed inset-0 bg-slate-900/35 backdrop-blur-[1px]"
                          onClick={() => setDrawerOpen(false)}
                        />




                  <div className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4">
                                    <div className="flex items-center gap-2.5">
                                        <Headset className="h-6 w-6 text-[#0E63E5]" aria-hidden="true" />




                                      <div>
                                          <p className="text-sm font-bold text-slate-900">
                                        Support Center
                                            </p>
                                          <p className="text-[11px] text-slate-500">
                                              Ababil B2B Operations
                                          </p>
                                </div>
                                  </div>

                          <button
                                    type="button"
                                        onClick={() => setDrawerOpen(false)}
                                        aria-label="Close navigation menu"
                                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                          >
                                      <X className="h-4 w-4" />
                            </button>
                          </div>



                              <div className="flex-1 overflow-y-auto p-4 space-y-5">


                          <div>
                                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                                            API Test Scenarios
                                    </p>
                                    <div className="space-y-1">
                                  {scenarios.map((item) => {


                                      const info = SCENARIO_LABELS[item];

                                            const active = scenario === item;




                                            return (




                                                  <button
                                                    key={item}
                                                  type="button"
                                                  onClick={() => {
                                                      onScenarioChange(item);
                                                        setDrawerOpen(false);
                                              }}
                                                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                                                  active
                                                          ? "bg-[#EBF2FF] font-semibold text-[#0E63E5]"
                                                        : "text-slate-700 hover:bg-slate-50"
                                                  }`}
                                              >
                                                  <span>
                                                  <span className="block font-semibold">
                                                      {info.label}
                                                          </span>
                                                      <span className="block text-[11px] font-normal text-slate-500">
                                                              {info.desc}
                                                      </span>
                                                      </span>
                                                  {active && (
                                                      <span className="h-2 w-2 rounded-full bg-[#0E63E5]" />
                                                  )}
                                                </button>
                                            );
                                        })}
                                        </div>
                                    </div>
                                </div>
                  </div>
                        </div>
            )}
            </>
          );
}




