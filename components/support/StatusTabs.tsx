"use client";


import {
        CheckCircle2,
    Folder,
  Mail,
          MessageCircle,
            RefreshCw
} from "lucide-react";
import type {
    MetadataOption,
      SupportStatusCounts,
      SupportStatusValue
} from "@/types/support";


interface StatusTabsProps {
      statuses: MetadataOption<SupportStatusValue>[];
            statusCounts?: SupportStatusCounts;
    isLoadingCounts: boolean;
          isUnreadActive: boolean;
    activeStatus?: SupportStatusValue;
      onToggleUnread: () => void;
          onSelectStatus: (status: SupportStatusValue | undefined) => void;
}





function StatusIcon({
          status,
        className = "h-4 w-4",
}: {
      status: SupportStatusValue;
        className?: string;
}) {
            switch (status) {
        case "open":


                    return <Folder className={className} aria-hidden="true" />;
        case "in_process":




                return <RefreshCw className={className} aria-hidden="true" />;
      case "need_reply":
                    return <MessageCircle className={className} aria-hidden="true" />;
      case "closed":




          return <CheckCircle2 className={className} aria-hidden="true" />;
  }
}








export function StatusTabs({
    statuses,
            statusCounts,
          isLoadingCounts,
            isUnreadActive,
          activeStatus,
    onToggleUnread,
      onSelectStatus,
}: StatusTabsProps) {
    const formatCount = (value?: number) => {
              if (isLoadingCounts && value === undefined) return "…";
        return value !== undefined ? value.toLocaleString() : "0";
  };


    return (
          <nav aria-label="Filter by unread and request status">




            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 md:grid md:grid-cols-5 md:gap-3 md:overflow-visible md:pb-0">




                <button
                            type="button"
                    aria-pressed={isUnreadActive}
                        onClick={onToggleUnread}
                          title="Unread filter works independently of status"
                    className={`relative inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full md:rounded-xl px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5] ${
                          isUnreadActive
                              ? "bg-[#0E63E5] text-white shadow-sm shadow-[#0E63E5]/25"
                                : "bg-[#E8EFFA] text-slate-900 hover:bg-[#DCE7F8]"
                            }`}
                        >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>
                      Unread ({formatCount(statusCounts?.unread)})
                      </span>
                  </button>

                      {statuses.length === 0
                  ? Array.from({ length: 4 }).map((_, idx) => (

                                <div
                              key={idx}
                                      className="h-10 min-w-[118px] animate-pulse rounded-full md:rounded-xl bg-slate-200/80"
                                    aria-hidden="true"
                            />
                                ))
                        : statuses.map((statusOption) => {
                              const isActive = activeStatus === statusOption.value;
                                const count = statusCounts?.[statusOption.value];



                            return (


                                      <button
                                          key={statusOption.value}
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() =>
                                            onSelectStatus(isActive ? undefined : statusOption.value)
                                        }
                                            title={
                                            isActive
                                                ? `Showing ${statusOption.label} — click to show all statuses`
                                                : `Filter by ${statusOption.label}`
                                        }
                                          className={`relative inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full md:rounded-xl px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5] ${
                                                isActive
                                                  ? "bg-[#0E63E5] text-white shadow-sm shadow-[#0E63E5]/25"
                                                  : "bg-[#E8EFFA] text-slate-900 hover:bg-[#DCE7F8]"
                                  }`}
                                >
                                          <StatusIcon
                                                status={statusOption.value}
                                                className="h-4 w-4 shrink-0"
                                    />
                                      <span>
                                            {statusOption.label} ({formatCount(count)})
                                          </span>
                                      </button>
                                  );
                            })}
          </div>




          <div className="mt-1 h-0.5 w-full rounded-full bg-slate-200/80 md:hidden">




              <div
                            className={`h-full w-24 rounded-full bg-[#0E63E5] transition-all ${
                              isUnreadActive
                                ? "translate-x-0"
                          : activeStatus === "open"
                              ? "translate-x-24"
                                        : activeStatus === "in_process"
                                    ? "translate-x-48"
                                            : activeStatus === "need_reply"
                                      ? "translate-x-64"
                                          : activeStatus === "closed"
                                            ? "translate-x-72"
                                          : "w-0"
                            }`}
                        />
              </div>
          </nav>
        );
}





