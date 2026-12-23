"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
      CheckCircle2,
        ChevronDown,
        Info,
    Loader2,
      Plus,
      X,
} from "lucide-react";
import { useCreateSupportRequest } from "@/hooks/useCreateSupportRequest";
import { ApiError } from "@/lib/api";
import { formatUtcDateAndTime } from "@/lib/format";
import type {
          ApiScenario,
            SupportCategoryValue,
    SupportMetadata,
        SupportPriorityValue
} from "@/types/support";




interface NewRequestModalProps {
  isOpen: boolean;
  metadata?: SupportMetadata;
    defaultCategory?: SupportCategoryValue;
          scenario?: ApiScenario;
            onClose: () => void;
}




export function NewRequestModal({
        isOpen,
        metadata,
  defaultCategory,
            scenario,
      onClose
}: NewRequestModalProps) {
          if (!isOpen) return null;

  return (
              <NewRequestModalDialog
                metadata={metadata}
                    defaultCategory={defaultCategory}
          scenario={scenario}
            onClose={onClose}
            />
      );
}

function launchConfetti() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
        canvas.remove();
        return () => {};
    }

    const colors = ["#0E63E5", "#22C55E", "#F59E0B", "#EC4899", "#8B5CF6", "#06B6D4"];
    const pieces = Array.from({ length: 100 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 9;
        return {
            x: canvas.width / 2,
            y: canvas.height * 0.42,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 5,
            size: 6 + Math.random() * 6,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.25,
            alpha: 1,
        };
    });

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
        const elapsed = now - start;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let alive = false;
        for (const p of pieces) {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.28;
            p.vx *= 0.99;
            p.rotation += p.vr;
            if (elapsed > 1400) {
                p.alpha = Math.max(0, p.alpha - 0.025);
            }
            if (p.alpha > 0 && p.y < canvas.height + 20) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
                ctx.restore();
            }
        }

        if (alive && elapsed < 3000) {
            rafId = requestAnimationFrame(tick);
        } else {
            canvas.remove();
        }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
        cancelAnimationFrame(rafId);
        canvas.remove();
    };
}

function NewRequestModalDialog({
    metadata,
        defaultCategory,
  scenario,
    onClose,
}: Omit<NewRequestModalProps, "isOpen">) {



        const initialCategory: SupportCategoryValue =
          defaultCategory ?? metadata?.categories[0]?.value ?? "flight";

            const initialType =
                metadata?.categories.find((c) => c.value === initialCategory)?.types[0]
          ?.value ?? "";





        const [category, setCategory] =
      useState<SupportCategoryValue>(initialCategory);
      const [type, setType] = useState<string>(initialType);




        const [priority, setPriority] = useState<SupportPriorityValue>("medium");

      const [poNumber, setPoNumber] = useState<string>("");



    const [subject, setSubject] = useState<string>("");

            const [description, setDescription] = useState<string>("");
            const [validationError, setValidationError] = useState<string | null>(null);

  const mutation = useCreateSupportRequest(scenario);

    useEffect(() => {
        if (!mutation.isSuccess) return;
        return launchConfetti();
    }, [mutation.isSuccess]);


    const categoryTypes = useMemo(() => {
              const match = metadata?.categories.find((c) => c.value === category);
              return match?.types ?? [];
  }, [metadata, category]);


        const effectiveType = useMemo(() => {
              if (categoryTypes.length === 0) return type;



            return categoryTypes.some((t) => t.value === type)
                    ? type
                : categoryTypes[0].value;
      }, [categoryTypes, type]);


          useEffect(() => {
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
      }, [onClose]);



    const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault();
      setValidationError(null);



      if (!effectiveType) {
                    setValidationError("Please select a request type.");
              return;
      }
                if (!poNumber.trim()) {
                    setValidationError("PO Number is required (e.g. PO13600001).");
          return;
                }




              if (!/^PO[0-9]{8}$/.test(poNumber.trim())) {
                    setValidationError(
                      "PO Number must start with PO followed by 8 digits (e.g. PO13600001)."
              );

            return;
          }
              if (!subject.trim()) {
            setValidationError("Subject is required.");
              return;
      }
          if (!description.trim()) {
            setValidationError("Description is required.");



                    return;
              }


            mutation.mutate({
                  category,
                    type: effectiveType,
                  priority,
                  poNumber: poNumber.trim(),
                  subject: subject.trim(),
            description: description.trim()
        });
        };





          const apiError = mutation.error instanceof ApiError ? mutation.error : null;

  const rawApiErrorMessage =
            apiError?.message ??
        mutation.error?.message ??
            "Failed to submit request.";

      const friendlyApiErrorMessage = rawApiErrorMessage.includes("regular expression")
              ? "PO Number must start with PO followed by 8 digits (e.g. PO13600001)."
      : rawApiErrorMessage;

        return (
      <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
                aria-labelledby="new-request-modal-title"
        >

            <div
                    className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px]"
                        onClick={onClose}
                />


                <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                    <div className="flex items-center justify-between border-b border-slate-200 bg-[#F4F8FE] px-5 py-4">
                        <div className="flex items-center gap-2">
                              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E63E5] text-white">
                                <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                        </span>
                                <div>
                              <h2
                                id="new-request-modal-title"
                                      className="text-base font-bold text-[#0F172A]"
                                >
                                    New Support Request
                                  </h2>
                                <p className="text-xs text-slate-500">
                                    Submit a simulated request to the Support Center API
                                </p>
                              </div>
                  </div>




                          <button
                            type="button"
                      onClick={onClose}
                            aria-label="Close new request dialog"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-800"
                    >
                                <X className="h-4 w-4" aria-hidden="true" />
                  </button>
              </div>

                {mutation.isSuccess && mutation.data ? (
                            <div className="space-y-4 p-5">




                          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />





                                    <div className="space-y-1 text-sm">
                                        <p className="font-bold text-emerald-900">
                                  Request Submitted (HTTP 201 Created)
                                </p>
                                  <p className="text-xs text-emerald-800">
                                            {mutation.data.message}
                                        </p>
                              </div>
                      </div>

                                <dl className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">



                              <div>
                                    <dt className="text-slate-500">Simulated ID</dt>
                              <dd className="mt-0.5 font-mono font-bold text-[#0E55CC]">
                                      {mutation.data.id}
                                    </dd>
                                    </div>




                              <div>
                              <dt className="text-slate-500">PO Number</dt>
                                    <dd className="mt-0.5 font-semibold text-slate-900">
                                            {mutation.data.poNumber}
                                      </dd>
                                    </div>

                          <div>
                                    <dt className="text-slate-500">Persisted</dt>
                                  <dd className="mt-0.5 font-semibold text-amber-700">
                                  {String(mutation.data.persisted)} (Demo Mode)
                                  </dd>
                              </div>



                              <div>
                                <dt className="text-slate-500">Created At</dt>
                                    <dd className="mt-0.5 font-semibold text-slate-900">
                                        {formatUtcDateAndTime(mutation.data.createdAt).date}{" "}
                                  {formatUtcDateAndTime(mutation.data.createdAt).time} UTC
                                        </dd>
                            </div>
                          </dl>

                      <div className="flex justify-end gap-2.5 pt-2">




                            <button
                                  type="button"
                                        onClick={() => {
                                        mutation.reset();
                                    setPoNumber("");
                                      setSubject("");
                                          setDescription("");
                                    }}
                                    className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                                    >
                              Create Another
                                  </button>



                                    <button
                                    type="button"
                                    onClick={onClose}
                                        className="inline-flex h-10 items-center rounded-lg bg-[#0E63E5] px-5 text-sm font-semibold text-white hover:bg-[#0A52C4]"
                          >
                                      Done
                                  </button>
                      </div>
                    </div>
              ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 p-5">
                        {(validationError || mutation.isError) && (




                            <div
                                      role="alert"
                                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
                                >
                                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />





                                <div>
                                  <p className="font-semibold">
                                        {validationError
                                                ? validationError
                                                  : apiError?.status === 429
                                                    ? `Rate limited (HTTP 429). Please retry${apiError.retryAfterSeconds ? ` after ${apiError.retryAfterSeconds}s` : " shortly"}.`
                                                    : friendlyApiErrorMessage}
                                    </p>
                              </div>
                                    </div>
                                )}





                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                                        <label
                                            htmlFor="new-req-category"
                                  className="mb-1 block text-xs font-semibold text-slate-800"
                                  >
                                      Category *
                                        </label>




                              <div className="relative">
                                      <select
                                        id="new-req-category"
                                          value={category}
                                        onChange={(e) =>
                                                setCategory(e.target.value as SupportCategoryValue)
                                                }
                                          className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-sm text-slate-800 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                      >
                                          {(metadata?.categories ?? []).map((cat) => (
                                              <option key={cat.value} value={cat.value}>
                                              {cat.label}
                                          </option>
                                            ))}
                                        </select>
                                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    </div>
                                  </div>


                                  <div>
                                  <label
                                            htmlFor="new-req-type"
                                  className="mb-1 block text-xs font-semibold text-slate-800"
                                        >
                                  Type *
                                      </label>

                                      <div className="relative">
                                        <select
                                          id="new-req-type"
                                      value={effectiveType}
                                          onChange={(e) => setType(e.target.value)}
                                        className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-sm text-slate-800 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                            >
                                      {categoryTypes.map((opt) => (
                                                  <option key={opt.value} value={opt.value}>
                                              {opt.label}
                                                  </option>
                                        ))}
                                      </select>
                                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    </div>
                            </div>
                          </div>


                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                  <div>
                                        <label
                                        htmlFor="new-req-priority"
                                      className="mb-1 block text-xs font-semibold text-slate-800"
                                >
                                          Priority *
                                  </label>




                                    <div className="relative">
                                    <select
                                            id="new-req-priority"
                                            value={priority}
                                              onChange={(e) =>
                                                    setPriority(e.target.value as SupportPriorityValue)
                                                }
                                          className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-sm text-slate-800 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                      >
                                      {(metadata?.priorities ?? []).map((p) => (
                                              <option key={p.value} value={p.value}>
                                                    {p.label}
                                                    </option>
                                        ))}
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                      </div>
                                    </div>



                                  <div>
                                        <label
                                        htmlFor="new-req-po"
                                            className="mb-1 block text-xs font-semibold text-slate-800"
                              >
                                        PO Number *
                                  </label>
                              <input
                                      id="new-req-po"
                                  type="text"
                                  value={poNumber}
                                    onChange={(e) => setPoNumber(e.target.value)}
                                      placeholder="e.g. PO13600001"
                                            required
                                            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                                      />
                            </div>
                            </div>




                              <div>
                                    <label
                                        htmlFor="new-req-subject"
                                      className="mb-1 block text-xs font-semibold text-slate-800"
                                >
                                  Subject *
                            </label>
                                  <input
                              id="new-req-subject"
                                        type="text"
                                    value={subject}
                                  onChange={(e) => setSubject(e.target.value)}
                                placeholder="e.g. Cancel booking"
                                  required
                                        className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                          />
                        </div>


                            <div>
                            <label
                                      htmlFor="new-req-description"
                                className="mb-1 block text-xs font-semibold text-slate-800"
                          >
                              Description *
                                </label>
                              <textarea
                                    id="new-req-description"
                                        rows={3}
                                value={description}
                              onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Describe your support request in detail..."
                              required
                                  className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0E63E5] focus:outline-none focus:ring-2 focus:ring-[#0E63E5]/15"
                            />
                          </div>

                            <div className="flex items-start gap-2 rounded-lg bg-[#F4F8FE] px-3 py-2 text-[11px] text-slate-600">
                                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E63E5]" />
                          <span>
                                    This endpoint is a demo mock (<code>persisted: false</code>).
                                    Submitted requests return HTTP 201 without modifying stored records.
                                  </span>
                      </div>



                                <div className="flex justify-end gap-2.5 pt-1">
                              <button
                                type="button"
                                    onClick={onClose}
                                disabled={mutation.isPending}
                              className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                          >
                                    Cancel
                                    </button>

                              <button
                              type="submit"
                                disabled={mutation.isPending}
                              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0E63E5] px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0A52C4] disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                {mutation.isPending && (
                                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              )}
                                      <span>Submit Request</span>
                          </button>
                                </div>
                    </form>
                    )}
                    </div>
      </div>
        );
}





