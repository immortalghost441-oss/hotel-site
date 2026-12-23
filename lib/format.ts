import type {
        SupportCategoryValue,
      SupportPriorityValue,
  SupportStatusValue
} from "@/types/support";








const MONTH_SHORT = [
          "Jan",
          "Feb",
    "Mar",
  "Apr",
        "May",
  "Jun",
  "Jul",
      "Aug",
    "Sep",
  "Oct",
      "Nov",
      "Dec",
] as const;





export function formatUtcDateAndTime(iso: string): {
      date: string;
          time: string;
} {
    const d = new Date(iso);




        if (Number.isNaN(d.getTime())) {
        return { date: iso, time: "" };
    }





      const day = String(d.getUTCDate()).padStart(2, "0");




            const month = MONTH_SHORT[d.getUTCMonth()];

            const year = d.getUTCFullYear();
          const hours = String(d.getUTCHours()).padStart(2, "0");



  const minutes = String(d.getUTCMinutes()).padStart(2, "0");




  return {
            date: `${day} ${month} ${year}`,
              time: `${hours}:${minutes}`
  };
}







export function formatShortDate(dateStr: string): string {
        if (!dateStr) return "";


    const parts = dateStr.split("-");



  if (parts.length !== 3) return dateStr;

  const year = Number(parts[0]);
            const monthIdx = Number(parts[1]) - 1;


  const day = String(Number(parts[2])).padStart(2, "0");
            if (!Number.isFinite(year) || monthIdx < 0 || monthIdx > 11) {




              return dateStr;
        }
      return `${day} ${MONTH_SHORT[monthIdx]} ${year}`;
}






export function formatCurrency(amount: number, currency: string): string {
            try {


      return new Intl.NumberFormat("en-US", {
            style: "currency",
              currency,
              maximumFractionDigits: 0,
      }).format(amount);
  } catch {




            return `${amount.toLocaleString()} ${currency}`;
          }
}







export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}




export function getRowAccentColor(
            status: SupportStatusValue,
  priority: SupportPriorityValue,
            category: SupportCategoryValue
): string {
        if (status === "in_process") {
        return priority === "high" ? "bg-[#E11D74]" : "bg-[#22C55E]";
          }
            if (status === "need_reply") {
                return "bg-[#EAB308]";
          }
            if (status === "closed") {
              return category === "hotel" ? "bg-[#0EA5E9]" : "bg-[#94A3B8]";
          }
      // open



      if (category === "rail") return "bg-[#7C3AED]";
        if (category === "other") return "bg-[#94A3B8]";
        return "bg-[#0E63E5]";
}




export function formatBookingStatus(status: string): string {




      return status
            .split("_")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

