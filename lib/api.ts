import type {
      ApiScenario,
        CreateSupportRequestInput,
      CreateSupportRequestResponse,
        SupportMetadata,
        SupportQueryFilters,
          SupportRequestDetail,
    SupportRequestsResponse
} from "@/types/support";




export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://ababilb2b.ir";






export class ApiError extends Error {
        status: number;
        code?: string;
    retryAfterSeconds: number | null;
    fieldErrors?: Record<string, string[]>;


            constructor(options: {
          message: string;
            status: number;
              code?: string;
      retryAfterSeconds?: number | null;
              fieldErrors?: Record<string, string[]>;
            }) {
          super(options.message);
        this.name = "ApiError";
        this.status = options.status;
              this.code = options.code;
              this.retryAfterSeconds = options.retryAfterSeconds ?? null;
            this.fieldErrors = options.fieldErrors;
            }
}









function parseRetryAfter(headerValue: string | null): number | null {
        if (!headerValue) return null;


            const trimmed = headerValue.trim();
      const numericSeconds = Number(trimmed);
          if (Number.isFinite(numericSeconds) && numericSeconds >= 0) {
        return Math.ceil(numericSeconds);
            }




          const dateMs = Date.parse(trimmed);
      if (!Number.isNaN(dateMs)) {
                const diffSeconds = Math.ceil((dateMs - Date.now()) / 1000);




              return diffSeconds > 0 ? diffSeconds : 0;
          }
    return null;
}

async function parseErrorResponse(response: Response): Promise<ApiError> {
            const retryAfterSeconds = parseRetryAfter(
          response.headers.get("Retry-After")
  );
            let message = `Request failed with status ${response.status}`;
      let code: string | undefined;
    let fieldErrors: Record<string, string[]> | undefined;





        try {




            const payload = (await response.json()) as {
                  error?: { code?: string; message?: string };
              title?: string;
                  message?: string;
                    errors?: Record<string, string[]>;
            };


        if (payload.error?.message) {
              message = payload.error.message;
              code = payload.error.code;
            } else if (payload.errors) {
            fieldErrors = payload.errors;
            const firstError = Object.values(payload.errors).flat()[0];
              message = firstError ?? payload.title ?? message;
            } else if (payload.title) {
              message = payload.title;
            } else if (payload.message) {
                message = payload.message;
            }
    } catch {
                if (response.statusText) {
                  message = `${response.status} ${response.statusText}`;
                }
      }




            return new ApiError({
        message,
                status: response.status,
      code,
            retryAfterSeconds,
            fieldErrors,
  });
}

async function apiFetch<T>(
      path: string,
            init?: RequestInit,
): Promise<T> {
          const response = await fetch(`${API_BASE_URL}${path}`, {
          ...init,
        headers: {
                  Accept: "application/json",
                  ...(init?.headers ?? {})
      }
      });




    if (!response.ok) {
              throw await parseErrorResponse(response);
          }




            return (await response.json()) as T;
}



export function buildRequestsSearchParams(
            filters: SupportQueryFilters,
): URLSearchParams {
          const params = new URLSearchParams();


    if (filters.category) params.set("category", filters.category);

        if (filters.status) params.set("status", filters.status);
          if (filters.unread === true) params.set("unread", "true");
      if (filters.priority) params.set("priority", filters.priority);



          if (filters.type) params.set("type", filters.type);

    const trimmedRef = filters.reference?.trim();
            if (trimmedRef) params.set("reference", trimmedRef);




          if (filters.fromDate) params.set("fromDate", filters.fromDate);

      if (filters.toDate) params.set("toDate", filters.toDate);





            params.set("page", String(Math.max(1, filters.page)));
          params.set("pageSize", String(Math.min(100, Math.max(1, filters.pageSize))));
  params.set("sortBy", filters.sortBy);
        params.set("sortDirection", filters.sortDirection);




    if (filters.scenario && filters.scenario !== "normal") {
        params.set("scenario", filters.scenario);
      }




        return params;
}






export function fetchSupportMetadata(
    signal?: AbortSignal
): Promise<SupportMetadata> {
      return apiFetch<SupportMetadata>("/api/mock/support/metadata", { signal });
}

export function fetchSupportRequests(
      filters: SupportQueryFilters,
            signal?: AbortSignal
): Promise<SupportRequestsResponse> {




          const params = buildRequestsSearchParams(filters);




      return apiFetch<SupportRequestsResponse>(
          `/api/mock/support/requests?${params.toString()}`,
          { signal }
        );
}




export function fetchSupportRequestDetail(
    id: string,
      scenario?: ApiScenario,
  signal?: AbortSignal,
): Promise<SupportRequestDetail> {



        const params = new URLSearchParams();



  if (scenario && scenario !== "normal") {
          params.set("scenario", scenario);
      }

            const query = params.toString();
  return apiFetch<SupportRequestDetail>(
        `/api/mock/support/requests/${encodeURIComponent(id)}${query ? `?${query}` : ""}`,
          { signal }
            );
}



export function createSupportRequest(
          input: CreateSupportRequestInput,
  scenario?: ApiScenario
): Promise<CreateSupportRequestResponse> {

      const params = new URLSearchParams();
        if (scenario && scenario !== "normal") {
          params.set("scenario", scenario);
            }

        const query = params.toString();
            return apiFetch<CreateSupportRequestResponse>(
            `/api/mock/support/requests${query ? `?${query}` : ""}`,
                {
                method: "POST",
          headers: {
                  "Content-Type": "application/json"
                  },
              body: JSON.stringify(input)
              }
          );
}

