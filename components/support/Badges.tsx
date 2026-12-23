"use client";
// import icons
import {
            BedDouble,
        Building2,
        Flag,
    Plane,
      Ticket,
      TrainFront,
} from "lucide-react";
import type {
        SupportCategoryValue,
    SupportPriorityValue,
    SupportStatusValue,
} from "@/types/support";





export function CategoryTabIcon({
        category,
          className = "h-4 w-4",
}: {
    category: SupportCategoryValue;
          className?: string;
}) {
      switch (category) {
                case "flight":
                    return <Plane className={className} aria-hidden="true" />;
          case "hotel":
          return <BedDouble className={className} aria-hidden="true" />;
              case "rail":




                    return <Ticket className={className} aria-hidden="true" />;
        case "other":
              default:
          return <Building2 className={className} aria-hidden="true" />;
      }
}








export function CategoryRowIcon({
      category,
        className = "h-4 w-4"
}: {
      category: SupportCategoryValue;
          className?: string;
}) {
    switch (category) {
            case "flight":


                  return (
                  <Plane className={`${className} text-[#1459C7]`} aria-hidden="true" />
          );

                case "hotel":
                return (
              <BedDouble
                  className={`${className} text-[#1E3A8A]`}
                      aria-hidden="true"
                      />
                );





          case "rail":



              return (
                    <TrainFront
                  className={`${className} text-[#1E3A8A]`}
                    aria-hidden="true"
                />
                  );


            case "other":
                default:




                    return (
                        <Building2
                          className={`${className} text-[#334155]`}
                  aria-hidden="true"
                      />
          );
    }
}





const PRIORITY_STYLES: Record<SupportPriorityValue, string> = {
          high: "bg-[#FDECEC] text-[#C62828]",
        medium: "bg-[#FEF6DC] text-[#A16207]",
          low: "bg-[#E8F8EC] text-[#15803D]",
};








export function PriorityBadge({
      priority,
            label,
}: {
            priority: SupportPriorityValue;
  label?: string;
}) {

  const displayLabel =
                label ?? priority.charAt(0).toUpperCase() + priority.slice(1);

  return (
              <span
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${PRIORITY_STYLES[priority]}`}
              >
                    <Flag className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{displayLabel}</span>
              </span>
          );
}




const STATUS_STYLES: Record<SupportStatusValue, string> = {
          open: "bg-[#E3EEFF] text-[#1D4ED8]",
      in_process: "bg-[#DCFCE7] text-[#15803D]",
    need_reply: "bg-[#D9E8FF] text-[#1D4ED8]",
  closed: "bg-[#E6ECF5] text-[#475569]"
};


export function StatusBadge({
      status,
    label,
}: {
          status: SupportStatusValue;
            label?: string;
}) {
    const fallback = status
            .split("_")
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join(" ");




        return (
          <span
                    className={`inline-flex min-w-[84px] items-center justify-center rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${STATUS_STYLES[status]}`}
          >
                    {label ?? fallback}
              </span>
          );
}


