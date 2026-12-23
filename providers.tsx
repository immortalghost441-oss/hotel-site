"use client";


import { useEffect, useRef, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";





type Props = {
            children: ReactNode;
};





export default function Providers({ children }: Props) {
            const [queryClient] = useState(
          () =>
          new QueryClient({
              defaultOptions: {
                  queries: {
                              refetchOnWindowFocus: false,
                                staleTime: 30 * 1000,
                        }
                }
              })
    );

    const audioCtxRef = useRef<AudioContext | null>(null);

    useEffect(() => {
        const playClickSound = () => {
            try {
                const AudioCtx =
                    window.AudioContext ||
                    (window as unknown as { webkitAudioContext?: typeof AudioContext })
                        .webkitAudioContext;
                if (!AudioCtx) return;

                if (!audioCtxRef.current) {
                    audioCtxRef.current = new AudioCtx();
                }

                const ctx = audioCtxRef.current;
                if (ctx.state === "suspended") {
                    void ctx.resume();
                }

                const now = ctx.currentTime;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = "triangle";
                osc.frequency.setValueAtTime(620, now);
                osc.frequency.exponentialRampToValueAtTime(240, now + 0.04);

                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now);
                osc.stop(now + 0.05);
            } catch {
                // ignore audio errors
            }
        };

        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const btn = target?.closest('button, [role="button"]');
            if (!btn) return;
            if (btn instanceof HTMLButtonElement && btn.disabled) return;
            playClickSound();
        };

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, []);


            return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
}




