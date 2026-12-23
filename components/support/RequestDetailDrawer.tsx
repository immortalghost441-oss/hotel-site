"use client";


import { useEffect, useMemo, useState } from "react";
import {
            AlertTriangle,
          Building,
      Calendar,
    Check,
  Clock,
    Copy,
      FileText,
  History,
            MessageSquare,
    Paperclip,
            RefreshCw,
  User,
            Users,
            X,
} from "lucide-react";
import {
    CategoryRowIcon,
      PriorityBadge,
          StatusBadge,
} from "@/components/support/Badges";
import { useSupportRequestDetail } from "@/hooks/useSupportRequestDetail";
import { ApiError } from "@/lib/api";
import {
  formatBookingStatus,
  formatCurrency,
        formatFileSize,
  formatShortDate,
          formatUtcDateAndTime,
} from "@/lib/format";
import type { ApiScenario, SupportMetadata } from "@/types/support";





interface RequestDetailDrawerProps {
      requestId: string | null;
            scenario?: ApiScenario;
  metadata?: SupportMetadata;
    onClose: () => void;
}



export function RequestDetailDrawer({
        requestId,
        scenario,
        metadata,
  onClose
}: RequestDetailDrawerProps) {



          const [copiedField, setCopiedField] = useState<string | null>(null);




            const { data, isLoading, isError, error, refetch, isFetching } =
          useSupportRequestDetail(requestId, scenario);

          const statusLabelMap = useMemo(() => {
                const map = new Map<string, string>();
            metadata?.statuses.forEach((s) => map.set(s.value, s.label));
                return map;
    }, [metadata]);

          const priorityLabelMap = useMemo(() => {



                const map = new Map<string, string>();
              metadata?.priorities.forEach((p) => map.set(p.value, p.label));


          return map;
    }, [metadata]);


      useEffect(() => {
              if (!requestId) return;

            const handleKeyDown = (e: KeyboardEvent) => {



          if (e.key === "Escape") onClose();
        };
                const originalOverflow = document.body.style.overflow;
          document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleKeyDown);

        return () => {
                document.body.style.overflow = originalOverflow;
                  window.removeEventListener("keydown", handleKeyDown);
          };
          }, [requestId, onClose]);





        if (!requestId) return null;




      const apiError = error instanceof ApiError ? error : null;





    const handleCopy = async (value: string, key: string) => {
            try {
                    await navigator.clipboard.writeText(value);
                    setCopiedField(key);
          window.setTimeout(() => setCopiedField(null), 1500);
              } catch {
          }
            };


      return (
                <div
                className="fixed inset-0 z-50 flex justify-end"
                  role="dialog"
                    aria-modal="true"
              aria-labelledby="request-detail-title"
              >
                  <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px] transition-opacity"
                  onClick={onClose}
                />


          <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-[#F8FAFD] shadow-2xl">

                <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4">
                  <div className="min-w-0">


                        <div className="flex flex-wrap items-center gap-2">
                              <h2
                              id="request-detail-title"
                                        className="text-base sm:text-lg font-bold text-[#0F172A]"
                                >
                                    {data ? `Ref: ${data.reference}` : `Request ${requestId}`}
                                    </h2>
                              {data && (
                                    <button
                                      type="button"
                                            onClick={() => handleCopy(data.reference, "ref")}
                                      aria-label="Copy reference number"
                                  className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-200 px-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                                      >
                                  {copiedField === "ref" ? (
                                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                                    ) : (
                                        <Copy className="h-3.5 w-3.5" />
                                        )}
                                        <span>{copiedField === "ref" ? "Copied" : "Copy"}</span>
                                </button>
                          )}
                                  {data?.isUnread && (
                                <span className="rounded-full bg-[#E3EEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E63E5]">
                                            Unread
                                </span>
                            )}
                        </div>
                                {data && (
                          <p className="mt-0.5 text-xs text-slate-500">
                                  PO: <span className="font-semibold text-slate-700">{data.poNumber}</span>
                              </p>
                          )}
                        </div>





                            <button
                        type="button"
                                onClick={onClose}
                                aria-label="Close request details"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E63E5]"
                          >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </div>




                <div className="flex-1 overflow-y-auto p-5 space-y-5">
                          {isLoading ? (

                              <div
                                  className="space-y-4 animate-pulse"
                              aria-busy="true"
                                    aria-label="Loading request details"
                              >
                                    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                                      <div className="h-5 w-48 rounded bg-slate-200" />



                                    <div className="h-4 w-64 rounded bg-slate-100" />




                              <div className="flex gap-2">


                                            <div className="h-6 w-20 rounded-full bg-slate-200" />


                                            <div className="h-6 w-24 rounded-full bg-slate-200" />
                                    </div>
                              </div>



                          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">

                                <div className="h-4 w-36 rounded bg-slate-200" />





                              <div className="grid grid-cols-2 gap-3">


                                    <div className="h-12 rounded-lg bg-slate-100" />


                                        <div className="h-12 rounded-lg bg-slate-100" />

                                  <div className="h-12 rounded-lg bg-slate-100" />


                                      <div className="h-12 rounded-lg bg-slate-100" />
                                      </div>
                                  </div>





                                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">

                                    <div className="h-4 w-28 rounded bg-slate-200" />


                                <div className="h-16 rounded-lg bg-slate-100" />




                                        <div className="h-16 rounded-lg bg-slate-100" />
                              </div>
                          </div>
                          ) : isError ? (
                            <div
                            role="alert"
                                className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center"
                              >
                                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                                <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                                  </div>


                                  <h3 className="text-base font-bold text-slate-900">
                                        {apiError?.status === 429
                                      ? "Rate Limit Reached (HTTP 429)"
                                        : "Failed to Load Request Details"}
                          </h3>
                            <p className="mt-1 max-w-sm text-sm text-slate-600">
                              {apiError?.message ??
                                      error?.message ??
                                        "Unable to fetch request details."}
                                </p>
                              <button
                                  type="button"
                                      onClick={() => refetch()}
                              disabled={isFetching}
                                  className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-[#0E63E5] px-4 text-sm font-semibold text-white hover:bg-[#0A52C4]"
                              >
                                <RefreshCw
                                          className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
                                />
                                  <span>Retry</span>
                              </button>
                          </div>
                        ) : data ? (
                          <>

                                    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
                                  <div className="flex flex-wrap items-start justify-between gap-3">


                                    <div className="flex items-start gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FC]">
                                                <CategoryRowIcon
                                                    category={data.category}
                                                      className="h-5 w-5"
                                                />
                                        </div>


                                        <div>
                                          <h3 className="text-base font-bold text-[#0F172A]">
                                                      {data.title}
                                                  </h3>
                                                  <p className="text-xs sm:text-sm text-slate-600">
                                                        {data.subtitle}
                                                    </p>
                                      </div>
                                  </div>



                                          <div className="flex items-center gap-2">
                                                <PriorityBadge
                                          priority={data.priority}
                                          label={priorityLabelMap.get(data.priority)}
                                            />
                                              <StatusBadge
                                              status={data.status}
                                          label={statusLabelMap.get(data.status)}
                                        />
                                  </div>
                              </div>


                                  <div className="grid grid-cols-1 gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600 sm:grid-cols-2">




                                  <div className="flex items-center gap-2">
                                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                                      <span>
                                                    Created:{" "}
                                                <strong className="text-slate-800">
                                                      {formatUtcDateAndTime(data.createdAt).date}{" "}
                                                {formatUtcDateAndTime(data.createdAt).time} UTC
                                                    </strong>
                                              </span>
                                      </div>


                                      <div className="flex items-center gap-2">
                                                <Clock className="h-3.5 w-3.5 text-slate-400" />
                                      <span>
                                                Updated:{" "}
                                            <strong className="text-slate-800">
                                                        {formatUtcDateAndTime(data.updatedAt).date}{" "}
                                                        {formatUtcDateAndTime(data.updatedAt).time} UTC
                                              </strong>
                                      </span>
                                        </div>
                                        </div>

                                {data.description && (
                                    <div className="rounded-lg bg-slate-50 p-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                                        {data.description}
                                      </div>
                                  )}
                                    </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                                <Building className="h-3.5 w-3.5" />
                                        Requester
                                    </p>
                                  <p className="mt-1.5 text-sm font-bold text-slate-900">
                                              {data.requester.displayName}
                                        </p>
                                    <p className="text-xs text-slate-500">
                                          {data.requester.agencyName} · {data.requester.id}
                                      </p>
                                  </div>



                                      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                            <User className="h-3.5 w-3.5" />
                                        Assigned Agent
                                            </p>
                                    <p className="mt-1.5 text-sm font-bold text-slate-900">
                                                {data.assignee?.displayName ?? "Unassigned"}
                                      </p>
                                        <p className="text-xs text-slate-500">
                                        {data.assignee ? `Agent ID: ${data.assignee.id}` : "Waiting for assignment"}
                                  </p>
                                </div>
                                    </div>



                              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                                      <div className="mb-3 flex items-center justify-between">
                                          <h4 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                                              <FileText className="h-4 w-4 text-[#0E63E5]" />
                                        Booking Information
                                  </h4>
                                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                                            {formatBookingStatus(data.booking.bookingStatus)}
                                    </span>
                              </div>



                                        <dl className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                                  <div className="rounded-lg bg-slate-50 p-2.5">
                                          <dt className="text-slate-500">Provider</dt>
                                        <dd className="mt-0.5 font-semibold text-slate-900">
                                              {data.booking.provider}
                                          </dd>
                                  </div>





                                  <div className="rounded-lg bg-slate-50 p-2.5">
                                            <dt className="text-slate-500">Total Amount</dt>
                                            <dd className="mt-0.5 font-semibold text-slate-900">
                                          {formatCurrency(
                                                    data.booking.totalAmount,
                                                data.booking.currency
                                          )}
                                                </dd>
                                        </div>



                                          <div className="rounded-lg bg-slate-50 p-2.5">
                                        <dt className="flex items-center gap-1 text-slate-500">
                                                <Users className="h-3 w-3" /> Passengers
                                            </dt>
                                        <dd className="mt-0.5 font-semibold text-slate-900">
                                              {data.booking.passengerCount}
                                      </dd>
                                        </div>



                                            {data.booking.origin && data.booking.destination && (
                                        <div className="rounded-lg bg-slate-50 p-2.5">
                                            <dt className="text-slate-500">Route</dt>
                                            <dd className="mt-0.5 font-semibold text-slate-900">
                                                  {data.booking.origin} → {data.booking.destination}
                                                </dd>
                                      </div>
                                            )}
                                        {data.booking.flightNumber && (

                                              <div className="rounded-lg bg-slate-50 p-2.5">
                                                <dt className="text-slate-500">Flight</dt>
                                                    <dd className="mt-0.5 font-semibold text-slate-900">
                                                    {data.booking.flightNumber}
                                                      {data.booking.airline ? ` (${data.booking.airline})` : ""}
                                                    </dd>
                                                </div>
                                        )}
                                          {data.booking.pnr && (
                                              <div className="rounded-lg bg-slate-50 p-2.5">
                                          <dt className="text-slate-500">PNR</dt>
                                                  <dd className="mt-0.5 font-mono font-semibold text-slate-900">
                                                {data.booking.pnr}
                                                    </dd>
                                        </div>
                                  )}
                                  {data.booking.trainNumber && (
                                        <div className="rounded-lg bg-slate-50 p-2.5">
                                            <dt className="text-slate-500">Train Number</dt>
                                          <dd className="mt-0.5 font-semibold text-slate-900">
                                              {data.booking.trainNumber}
                                            </dd>
                                              </div>
                                          )}
                                      {data.booking.departureAt && (
                                                <div className="rounded-lg bg-slate-50 p-2.5">
                                            <dt className="text-slate-500">Departure</dt>
                                          <dd className="mt-0.5 font-semibold text-slate-900">
                                                      {formatUtcDateAndTime(data.booking.departureAt).date}{" "}
                                                        {formatUtcDateAndTime(data.booking.departureAt).time}
                                                  </dd>
                                        </div>
                                            )}



                                            {data.booking.hotelName && (
                                                <div className="rounded-lg bg-slate-50 p-2.5 col-span-2 sm:col-span-2">
                                              <dt className="text-slate-500">Hotel</dt>
                                          <dd className="mt-0.5 font-semibold text-slate-900">
                                                      {data.booking.hotelName}
                                                  {data.booking.city ? `, ${data.booking.city}` : ""}
                                                  </dd>
                                          </div>
                                            )}
                                  {data.booking.roomCount !== undefined && (



                                          <div className="rounded-lg bg-slate-50 p-2.5">
                                              <dt className="text-slate-500">Rooms</dt>
                                            <dd className="mt-0.5 font-semibold text-slate-900">
                                                        {data.booking.roomCount}
                                              </dd>
                                              </div>
                                          )}
                                  {data.booking.checkIn && data.booking.checkOut && (


                                        <div className="rounded-lg bg-slate-50 p-2.5 col-span-2 sm:col-span-3">
                                            <dt className="text-slate-500">Stay Dates</dt>
                                                    <dd className="mt-0.5 font-semibold text-slate-900">
                                              {formatShortDate(data.booking.checkIn)} –{" "}
                                                      {formatShortDate(data.booking.checkOut)}
                                          </dd>
                                        </div>
                                    )}


                                      {data.booking.serviceName && (
                                          <div className="rounded-lg bg-slate-50 p-2.5 col-span-2 sm:col-span-3">
                                                    <dt className="text-slate-500">Service</dt>
                                                    <dd className="mt-0.5 font-semibold text-slate-900">
                                                {data.booking.serviceName}
                                                </dd>
                                            </div>
                                          )}
                                </dl>
                          </div>


                              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                                        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                                        <MessageSquare className="h-4 w-4 text-[#0E63E5]" />
                                          Messages ({data.messages.length})
                                      </h4>
                                      {data.messages.length === 0 ? (
                                    <p className="text-xs text-slate-500">No messages yet.</p>
                                        ) : (
                                          <div className="space-y-3">
                                        {data.messages.map((msg) => {
                                                    const isAgent = msg.senderType === "agent";




                                          const ts = formatUtcDateAndTime(msg.createdAt);

                                          return (



                                              <div
                                                      key={msg.id}
                                                  className={`rounded-xl p-3 text-xs sm:text-sm ${
                                                              isAgent
                                                            ? "border border-[#D7E6FF] bg-[#F2F7FF]"
                                                            : "border border-slate-200 bg-slate-50"
                                                    }`}
                                              >


                                                      <div className="mb-1 flex items-center justify-between gap-2">
                                                        <span className="font-bold text-slate-900">
                                                              {msg.senderName}
                                                                <span
                                                              className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                                                                          isAgent
                                                                      ? "bg-[#DCEAFF] text-[#0E55CC]"
                                                                                : "bg-slate-200 text-slate-700"
                                                                  }`}
                                                            >
                                                                        {msg.senderType}
                                                                    </span>
                                                          </span>
                                                          <span className="text-[11px] text-slate-500">
                                                                    {ts.date} {ts.time}
                                                        </span>
                                                  </div>





                                                  <p className="text-slate-700 leading-relaxed">
                                                                {msg.body}
                                                        </p>
                                              </div>
                                                  );
                                      })}
                                  </div>
                                )}
                          </div>

                          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                                      <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                                            <Paperclip className="h-4 w-4 text-[#0E63E5]" />
                                  Attachments ({data.attachments.length})
                              </h4>
                                        {data.attachments.length === 0 ? (
                                      <p className="text-xs text-slate-500">
                                              No files attached to this request.
                                    </p>
                                    ) : (
                                      <ul className="space-y-2">
                                              {data.attachments.map((att) => (
                                                    <li
                                              key={att.id}
                                                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs"
                                                    >


                                                <div className="flex min-w-0 items-center gap-2.5">
                                                          <FileText className="h-4 w-4 shrink-0 text-[#0E63E5]" />


                                                  <div className="min-w-0">
                                                                <p className="truncate font-semibold text-slate-900">
                                                          {att.fileName}
                                                                </p>
                                                      <p className="text-[11px] text-slate-500">
                                                                    {att.contentType} · {formatFileSize(att.sizeBytes)}
                                                      </p>
                                                    </div>
                                                      </div>
                                                      {att.downloadUrl ? (
                                                  <a
                                                              href={att.downloadUrl}
                                                              target="_blank"
                                                      rel="noreferrer"
                                                        className="shrink-0 font-semibold text-[#0E63E5] hover:underline"
                                                          >
                                                        Download
                                                      </a>
                                                    ) : (
                                                          <span className="shrink-0 rounded bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                                                                Demo file
                                                      </span>
                                                )}
                                                    </li>
                                      ))}
                                      </ul>
                              )}
                            </div>





                                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                                      <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                                    <History className="h-4 w-4 text-[#0E63E5]" />
                                            Status History ({data.timeline.length})
                                </h4>
                                        <ol className="relative ml-2 space-y-4 border-l-2 border-slate-200 pl-4">
                                    {data.timeline.map((step, idx) => {

                                        const ts = formatUtcDateAndTime(step.createdAt);


                                        return (
                                                    <li key={`${step.event}-${idx}`} className="relative">
                                                    <span
                                                  className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-[#0E63E5] ring-4 ring-white"
                                                        aria-hidden="true"
                                              />



                                              <div className="flex flex-wrap items-center justify-between gap-2">



                                                            <div className="flex items-center gap-2">
                                                          <span className="text-xs font-bold capitalize text-slate-900">
                                                          {step.event.replace(/_/g, " ")}
                                                                </span>
                                                      <StatusBadge
                                                            status={step.status}
                                                                    label={statusLabelMap.get(step.status)}
                                                          />
                                                            </div>
                                                  <span className="text-[11px] text-slate-500">
                                                                {ts.date} {ts.time} UTC
                                                            </span>
                                                    </div>

                                                      <p className="mt-0.5 text-xs text-slate-500">
                                                    By {step.actor}
                                                    </p>
                                          </li>
                                            );
                                          })}
                              </ol>
                                </div>
                          </>
                  ) : null}
              </div>
              </div>
        </div>
  );
}


