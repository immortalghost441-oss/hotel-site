"use client";





import { Plus } from "lucide-react";
import { CategoryTabIcon } from "@/components/support/Badges";
import type { CategoryMetadata, SupportCategoryValue } from "@/types/support";





interface CategoryTabsProps {
  categories: CategoryMetadata[];
          isLoading: boolean;
    activeCategory?: SupportCategoryValue;
            onSelectCategory: (category: SupportCategoryValue | undefined) => void;
      onNewRequest: () => void;
}







export function CategoryTabs({
            categories,
      isLoading,
    activeCategory,
      onSelectCategory,
      onNewRequest,
}: CategoryTabsProps) {




            return (

            <section
              aria-label="Service categories and actions"
                  className="flex flex-col gap-3 md:flex-row md:items-center"
              >


            <div
                    role="group"
                      aria-label="Filter by service category"
                className="grid flex-1 grid-cols-4 gap-2 sm:gap-3"
                  >
              {isLoading && categories.length === 0
                        ? Array.from({ length: 4 }).map((_, index) => (
                                    <div
                                      key={index}
                                    className="h-11 animate-pulse rounded-xl bg-slate-200/80"
                                aria-hidden="true"
                              />
                          ))
                      : categories.map((category) => {




                          const isActive = activeCategory === category.value;

                              return (

                                        <button
                                          key={category.value}
                                            type="button"
                                    aria-pressed={isActive}
                                        onClick={() =>
                                              onSelectCategory(isActive ? undefined : category.value)
                                    }
                                            title={
                                      isActive
                                                ? `Showing ${category.label} requests — click to show all categories`
                                            : `Filter by ${category.label}`
                                          }
                                            className={`inline-flex h-11 items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2 sm:px-4 text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5] focus-visible:ring-offset-1 ${
                                                isActive
                                            ? "bg-[#0E63E5] text-white shadow-sm shadow-[#0E63E5]/25"
                                                    : "bg-[#E8EFFA] text-slate-900 hover:bg-[#DCE7F8]"
                                      }`}
                              >
                                        <CategoryTabIcon
                                      category={category.value}
                                        className="h-4 w-4 shrink-0"
                                        />
                                        <span className="truncate">{category.label}</span>
                              </button>
                            );
                          })}
                    </div>





                  <button
                    type="button"
                      onClick={onNewRequest}
                className="inline-flex h-11 w-full md:w-auto md:min-w-[168px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0E63E5] px-5 text-sm font-semibold text-white shadow-sm shadow-[#0E63E5]/25 transition-colors hover:bg-[#0A52C4] active:bg-[#0846AA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5] focus-visible:ring-offset-1"
                >
                      <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  <span>New Request</span>
              </button>
        </section>
      );
}





