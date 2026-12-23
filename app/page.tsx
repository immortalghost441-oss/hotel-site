import { Suspense } from "react";
import { SupportCenterClient } from "@/components/support/SupportCenterClient";


const TAB_PLACEHOLDERS = [0, 1, 2, 3];



const STATUS_PLACEHOLDERS = [0, 1, 2, 3, 4];




function SupportCenterFallback() {

  return (
                <div className="min-h-screen bg-[#F4F7FB]">





              <header className="h-16 border-b border-slate-200 bg-white" />




                    <main
                    aria-busy="true"
              aria-label="Loading support center"
              className="mx-auto max-w-[1380px] animate-pulse space-y-4 px-4 py-4 sm:px-6 sm:py-5"
                    >





                        <section className="flex flex-col gap-3 md:flex-row md:items-center">



                    <div className="grid flex-1 grid-cols-4 gap-2 sm:gap-3">
                            {TAB_PLACEHOLDERS.map((i) => (
                            <span
                                        key={i}
                                      className="h-11 rounded-xl bg-slate-200/80"
                          />
                              ))}
                      </div>

                  <span className="h-11 w-full shrink-0 rounded-xl bg-slate-200/80 md:w-[168px]" />



                      </section>





                      <section className="h-44 rounded-xl border border-slate-200 bg-white" />


                    <nav className="flex gap-2 overflow-hidden md:grid md:grid-cols-5 md:gap-3">
                          {STATUS_PLACEHOLDERS.map((i) => (
                              <span
                                  key={i}
                                    className="h-10 min-w-[110px] shrink-0 rounded-full bg-slate-200/80 md:min-w-0 md:rounded-xl"
                          />
                  ))}
                </nav>








                    <section className="h-96 rounded-xl border border-slate-200 bg-white" />





              </main>


        </div>
  );
}




export default function SupportCenterPage() {
            return (
        <Suspense fallback={<SupportCenterFallback />}>
                    <SupportCenterClient />
            </Suspense>
      );
}


