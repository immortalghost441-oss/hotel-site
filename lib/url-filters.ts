import type {
        ApiScenario,
      SortDirection,
          SupportCategoryValue,
    SupportPriorityValue,
    SupportQueryFilters,
          SupportSortBy,
    SupportStatusValue,
} from "@/types/support";


const VALID_CATEGORIES = new Set<SupportCategoryValue>([
          "flight",
  "hotel",
      "rail",
          "other"
]);








const VALID_STATUSES = new Set<SupportStatusValue>([
  "open",
      "in_process",
        "need_reply",
            "closed",
]);









const VALID_PRIORITIES = new Set<SupportPriorityValue>([
          "low",
        "medium",
      "high",
]);






const VALID_SORT_BY = new Set<SupportSortBy>([
  "createdAt",
    "updatedAt",
          "priority",
  "reference"
]);







const VALID_SORT_DIR = new Set<SortDirection>(["asc", "desc"]);








const VALID_SCENARIOS = new Set<ApiScenario>([
      "normal",
  "slow",
        "empty",
            "error",
          "rate_limit"
]);










const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;




export const DEFAULT_FILTERS: SupportQueryFilters = {
          page: 1,
            pageSize: 10,
        sortBy: "createdAt",
  sortDirection: "desc",
};








export function parseFiltersFromSearchParams(
          searchParams: URLSearchParams,
): SupportQueryFilters {
            const categoryRaw = searchParams.get("category");



      const statusRaw = searchParams.get("status");




      const unreadRaw = searchParams.get("unread");

        const priorityRaw = searchParams.get("priority");
            const typeRaw = searchParams.get("type")?.trim() || undefined;
          const referenceRaw = searchParams.get("reference") ?? undefined;



          const fromDateRaw = searchParams.get("fromDate");


  const toDateRaw = searchParams.get("toDate");
            const pageRaw = Number(searchParams.get("page"));




        const pageSizeRaw = Number(searchParams.get("pageSize"));

      const sortByRaw = searchParams.get("sortBy");

            const sortDirRaw = searchParams.get("sortDirection");




    const scenarioRaw = searchParams.get("scenario");



      const filters: SupportQueryFilters = {
          page:
                    Number.isInteger(pageRaw) && pageRaw >= 1
                        ? pageRaw
                    : DEFAULT_FILTERS.page,
        pageSize:
                  Number.isInteger(pageSizeRaw) && pageSizeRaw >= 1 && pageSizeRaw <= 100
                        ? pageSizeRaw
                        : DEFAULT_FILTERS.pageSize,
            sortBy:
                sortByRaw && VALID_SORT_BY.has(sortByRaw as SupportSortBy)
                ? (sortByRaw as SupportSortBy)
                : DEFAULT_FILTERS.sortBy,
          sortDirection:
                    sortDirRaw && VALID_SORT_DIR.has(sortDirRaw as SortDirection)
                ? (sortDirRaw as SortDirection)
                      : DEFAULT_FILTERS.sortDirection
          };





            if (categoryRaw && VALID_CATEGORIES.has(categoryRaw as SupportCategoryValue)) {
                filters.category = categoryRaw as SupportCategoryValue;
  }



    if (statusRaw && VALID_STATUSES.has(statusRaw as SupportStatusValue)) {
        filters.status = statusRaw as SupportStatusValue;
      }




  if (unreadRaw === "true") {
                filters.unread = true;
          }
    if (priorityRaw && VALID_PRIORITIES.has(priorityRaw as SupportPriorityValue)) {
          filters.priority = priorityRaw as SupportPriorityValue;
  }
    if (typeRaw) {
        filters.type = typeRaw;
          }



      if (referenceRaw && referenceRaw.trim().length > 0) {
          filters.reference = referenceRaw.trim();
        }

            if (fromDateRaw && ISO_DATE_RE.test(fromDateRaw)) {
      filters.fromDate = fromDateRaw;
            }
  if (toDateRaw && ISO_DATE_RE.test(toDateRaw)) {
      filters.toDate = toDateRaw;
    }



    if (
        scenarioRaw &&
              scenarioRaw !== "normal" &&
      VALID_SCENARIOS.has(scenarioRaw as ApiScenario)
            ) {
                filters.scenario = scenarioRaw as ApiScenario;
    }




  return filters;
}








export function serializeFiltersToUrlParams(
        filters: SupportQueryFilters
): URLSearchParams {
    const params = new URLSearchParams();

  if (filters.category) params.set("category", filters.category);

        if (filters.status) params.set("status", filters.status);
    if (filters.unread === true) params.set("unread", "true");
            if (filters.priority) params.set("priority", filters.priority);
            if (filters.type) params.set("type", filters.type);
      if (filters.reference?.trim()) {
        params.set("reference", filters.reference.trim());
        }

          if (filters.fromDate) params.set("fromDate", filters.fromDate);
  if (filters.toDate) params.set("toDate", filters.toDate);

            if (filters.page !== DEFAULT_FILTERS.page) {
              params.set("page", String(filters.page));
  }


  if (filters.pageSize !== DEFAULT_FILTERS.pageSize) {
              params.set("pageSize", String(filters.pageSize));
    }
  if (filters.sortBy !== DEFAULT_FILTERS.sortBy) {
                params.set("sortBy", filters.sortBy);
      }


      if (filters.sortDirection !== DEFAULT_FILTERS.sortDirection) {
              params.set("sortDirection", filters.sortDirection);
    }




          if (filters.scenario && filters.scenario !== "normal") {
              params.set("scenario", filters.scenario);
        }

      return params;
}




