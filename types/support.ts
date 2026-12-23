export type SupportCategoryValue = "flight" | "hotel" | "rail" | "other";



export type SupportStatusValue = "open" | "in_process" | "need_reply" | "closed";
export type SupportPriorityValue = "low" | "medium" | "high";
export type SupportSortBy = "createdAt" | "updatedAt" | "priority" | "reference";




export type SortDirection = "asc" | "desc";
export type ApiScenario = "normal" | "slow" | "empty" | "error" | "rate_limit";





export interface MetadataOption<T extends string = string> {
        value: T;
    label: string;
}












export interface CategoryMetadata {
    value: SupportCategoryValue;
    label: string;
    types: MetadataOption[];
}









export interface SupportMetadata {
  categories: CategoryMetadata[];
      statuses: MetadataOption<SupportStatusValue>[];
            priorities: MetadataOption<SupportPriorityValue>[];
      recordCount: number;
  dateRange: {
          from: string;
              to: string;
    };
          maxPageSize: number;
        timeZone: string;
            createPersists: boolean;
        scenarios: ApiScenario[];
}









export interface SupportAssignee {
  id: string;
    displayName: string;
}











export interface SupportRequester {
            id: string;
  displayName: string;
  agencyName: string;
}













export interface SupportBooking {
          currency: string;
    totalAmount: number;
            passengerCount: number;
        bookingStatus: string;
          provider: string;
    // Flight fields
            origin?: string;
      destination?: string;
            departureAt?: string;
      airline?: string;
    flightNumber?: string;
  pnr?: string;
            // Hotel fields
  city?: string;
        hotelName?: string;
            checkIn?: string;
            checkOut?: string;
  roomCount?: number;
          // Rail fields
        trainNumber?: string;
      // Other fields
        serviceName?: string;
}









export interface SupportRequestItem {
    id: string;
            reference: string;
        poNumber: string;
          category: SupportCategoryValue;
          type: string;
    title: string;
    subtitle: string;
    priority: SupportPriorityValue;
      status: SupportStatusValue;
  isUnread: boolean;
      createdAt: string;
            updatedAt: string;
  assignee: SupportAssignee | null;
  requester: SupportRequester;
        messageCount: number;
  attachmentCount: number;
            booking: SupportBooking;
}

export interface SupportMessage {
  id: string;
        senderType: "customer" | "agent" | string;
          senderName: string;
  body: string;
    createdAt: string;
}




export interface SupportAttachment {
            id: string;
          fileName: string;
            contentType: string;
      sizeBytes: number;
  downloadUrl: string | null;
}




export interface SupportTimelineEvent {
    event: string;
          status: SupportStatusValue;
    createdAt: string;
        actor: string;
}







export interface SupportRequestDetail extends SupportRequestItem {
      description: string;
        messages: SupportMessage[];
    attachments: SupportAttachment[];
      timeline: SupportTimelineEvent[];
}













export interface SupportPagination {
    page: number;
            pageSize: number;
  totalItems: number;
      totalPages: number;
        hasNextPage: boolean;
          hasPreviousPage: boolean;
}







export interface SupportStatusCounts {
    open: number;
      in_process: number;
      need_reply: number;
    closed: number;
    all: number;
      unread: number;
}





export interface SupportRequestsResponse {
    items: SupportRequestItem[];
    pagination: SupportPagination;
          statusCounts: SupportStatusCounts;
}


export interface SupportQueryFilters {
      category?: SupportCategoryValue;
    status?: SupportStatusValue;
    unread?: boolean;
  priority?: SupportPriorityValue;
      type?: string;
      reference?: string;
  fromDate?: string;
      toDate?: string;
    page: number;
        pageSize: number;
          sortBy: SupportSortBy;
            sortDirection: SortDirection;
      scenario?: ApiScenario;
}

export interface CreateSupportRequestInput {
            category: SupportCategoryValue;
            type: string;
          priority: SupportPriorityValue;
      poNumber: string;
        subject: string;
    description: string;
}





export interface CreateSupportRequestResponse {







        id: string;
      category: SupportCategoryValue;
            type: string;
        priority: SupportPriorityValue;
          poNumber: string;
  subject: string;
        description: string;
          status: SupportStatusValue;
    createdAt: string;
      persisted: boolean;










        message: string;
}




