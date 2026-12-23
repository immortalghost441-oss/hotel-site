"use client";


import { useEffect, useMemo, useState } from "react";
import { AlertCircle, FlaskConical, RefreshCw } from "lucide-react";
import { CategoryTabs } from "@/components/support/CategoryTabs";
import { FiltersPanel } from "@/components/support/FiltersPanel";
import { HeaderBar } from "@/components/support/HeaderBar";
import { NewRequestModal } from "@/components/support/NewRequestModal";
import { PaginationBar } from "@/components/support/PaginationBar";
import { RequestDetailDrawer } from "@/components/support/RequestDetailDrawer";
import { RequestsList } from "@/components/support/RequestsList";
import { StatusTabs } from "@/components/support/StatusTabs";
import { useDebounce } from "@/hooks/useDebounce";
import { useSupportMetadata } from "@/hooks/useSupportMetadata";
import { useSupportRequests } from "@/hooks/useSupportRequests";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type { ApiScenario, SupportCategoryValue } from "@/types/support";



export function SupportCenterClient() {
            const { filters, updateFilters, resetFilters } = useUrlFilters();

            const urlReference = filters.reference ?? "";




      const [referenceDraft, setReferenceDraft] = useState<{
                fromUrl: string;
            value: string;
      } | null>(null);

            const referenceInput =
                referenceDraft && referenceDraft.fromUrl === urlReference
                ? referenceDraft.value
              : urlReference;



          const handleReferenceInputChange = (value: string) => {
          setReferenceDraft({ fromUrl: urlReference, value });
        };


    const debouncedReference = useDebounce(referenceInput, 400);

            const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
        null
  );
      const [isNewRequestOpen, setIsNewRequestOpen] = useState(false);



  useEffect(() => {
          const trimmed = debouncedReference.trim();

          const current = urlReference.trim();
                if (trimmed !== current) {
            updateFilters({ reference: trimmed || undefined });
              }
  }, [debouncedReference, urlReference, updateFilters]);





  const metadataQuery = useSupportMetadata();


          const requestsQuery = useSupportRequests(filters);


            const metadata = metadataQuery.data;
        const requestsData = requestsQuery.data;





    const hasActiveFilters = useMemo(
                () =>
              Boolean(
                filters.category ||
                      filters.status ||
                            filters.unread ||
                  filters.priority ||
                          filters.type ||
                        filters.reference ||
                    filters.fromDate ||
                      filters.toDate,
                    ),
                [filters],
      );





          const handleCategorySelect = (category: SupportCategoryValue | undefined) => {
            let nextType = filters.type;


                if (category && nextType && metadata) {
                    const catMeta = metadata.categories.find((c) => c.value === category);
                const validTypes = new Set(catMeta?.types.map((t) => t.value) ?? []);
                if (!validTypes.has(nextType)) {
                      nextType = undefined;
          }
        }
                updateFilters({ category, type: nextType });
  };





    const handleSearchSubmit = () => {


          const trimmed = referenceInput.trim();
              const current = (filters.reference ?? "").trim();
                if (trimmed !== current) {
          updateFilters({ reference: trimmed || undefined });
      } else {
              void requestsQuery.refetch();
              }
    };



      const handleReset = () => {
            setReferenceDraft(null);
              resetFilters();
      };


  const handleScenarioChange = (scenario: ApiScenario) => {
              updateFilters(
            { scenario: scenario === "normal" ? undefined : scenario },
                { resetPage: false },
      );
  };

            const activeScenario: ApiScenario = filters.scenario ?? "normal";




    return (


          <div className="min-h-screen bg-[#F4F7FB] text-[#0F172A]">
            <HeaderBar
              searchValue={referenceInput}
                      onSearchChange={handleReferenceInputChange}
                      onSearchSubmit={handleSearchSubmit}
              unreadCount={requestsData?.statusCounts.unread}
              isUnreadActive={filters.unread === true}
              onToggleUnread={() =>
                            updateFilters({ unread: filters.unread ? undefined : true })
                        }
                    scenario={activeScenario}
                      availableScenarios={metadata?.scenarios}
                        onScenarioChange={handleScenarioChange}
                />




                    {activeScenario !== "normal" && (
              <div
                          role="status"
                          className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900"
                  >

                      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 sm:px-2">
                        <span className="flex items-center gap-2 font-medium">
                                <FlaskConical className="h-3.5 w-3.5 text-amber-700" />
                              API test scenario active:{" "}
                                <strong className="uppercase">{activeScenario}</strong>
                              </span>
                        <button
                                    type="button"
                                onClick={() => handleScenarioChange("normal")}
                              className="rounded-md bg-amber-200/70 px-2.5 py-1 font-semibold text-amber-950 hover:bg-amber-200"
                            >
                                    Switch to Normal
                              </button>
                  </div>
                </div>
                )}


          <main className="mx-auto max-w-[1380px] space-y-4 px-4 py-4 sm:px-6 sm:py-5">
              {metadataQuery.isError && (


                    <div
                            role="alert"
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-800"
                        >
                        <span className="flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                    Failed to load filter metadata. Some filter options may be
                            unavailable.
                        </span>


                              <button
                                  type="button"
                                onClick={() => metadataQuery.refetch()}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                              >
                          <RefreshCw className="h-3.5 w-3.5" />
                          Retry
                          </button>
                        </div>
                        )}

              <CategoryTabs
                      categories={metadata?.categories ?? []}
                    isLoading={metadataQuery.isLoading}
                            activeCategory={filters.category}
                        onSelectCategory={handleCategorySelect}
                        onNewRequest={() => setIsNewRequestOpen(true)}
                  />



                      <FiltersPanel
                      metadata={metadata}
                    activeCategory={filters.category}
                      fromDate={filters.fromDate ?? ""}
                            toDate={filters.toDate ?? ""}
                    reference={referenceInput}
                          priority={filters.priority ?? ""}
                        type={filters.type ?? ""}
                      onFromDateChange={(val) =>
                            updateFilters({ fromDate: val || undefined })
                            }
                          onToDateChange={(val) => updateFilters({ toDate: val || undefined })}
                          onReferenceChange={handleReferenceInputChange}
                      onPriorityChange={(val) =>
                        updateFilters({ priority: val || undefined })
                          }
                      onTypeChange={(val) => updateFilters({ type: val || undefined })}
                        onSearchSubmit={handleSearchSubmit}
                          onReset={handleReset}
                  hasActiveFilters={hasActiveFilters}
                        />

                        <StatusTabs
                            statuses={metadata?.statuses ?? []}
                      statusCounts={requestsData?.statusCounts}
                            isLoadingCounts={requestsQuery.isLoading}
                        isUnreadActive={filters.unread === true}
                  activeStatus={filters.status}
                          onToggleUnread={() =>
                        updateFilters({ unread: filters.unread ? undefined : true })
                            }
                          onSelectStatus={(status) => updateFilters({ status })}
              />


                        <RequestsList
                          items={requestsData?.items ?? []}
                        totalItems={requestsData?.pagination.totalItems}
                          metadata={metadata}
                    isLoading={requestsQuery.isLoading}
                          isFetching={requestsQuery.isFetching}
                        isError={requestsQuery.isError}
                    error={requestsQuery.error}
                        failureCount={requestsQuery.failureCount}
                  failureReason={requestsQuery.failureReason}
                        sortBy={filters.sortBy}
                      sortDirection={filters.sortDirection}
                            onSortChange={(sortBy, sortDirection) =>
                          updateFilters({ sortBy, sortDirection })
                      }
                            onSelectRequest={(id) => setSelectedRequestId(id)}
                        onRetry={() => requestsQuery.refetch()}
                            onResetFilters={handleReset}
                  hasActiveFilters={hasActiveFilters}
                            pageSize={filters.pageSize}
              />


                    {!requestsQuery.isError && (
                      <PaginationBar
                      pagination={requestsData?.pagination}
                        pageSize={filters.pageSize}
                      maxPageSize={metadata?.maxPageSize}
                          isFetching={requestsQuery.isFetching}
                                onPageChange={(page) => updateFilters({ page }, { resetPage: false })}
                          onPageSizeChange={(pageSize) => updateFilters({ pageSize })}
                      />
                    )}
          </main>




                  <RequestDetailDrawer
              requestId={selectedRequestId}
                        scenario={filters.scenario}
                        metadata={metadata}
                    onClose={() => setSelectedRequestId(null)}
                  />




            <NewRequestModal
                    isOpen={isNewRequestOpen}
                      metadata={metadata}
                    defaultCategory={filters.category}
                        scenario={filters.scenario}
                      onClose={() => setIsNewRequestOpen(false)}
              />
      </div>
            );
}



