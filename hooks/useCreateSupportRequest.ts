"use client";




import { useMutation } from "@tanstack/react-query";
import { createSupportRequest } from "@/lib/api";
import type { ApiScenario, CreateSupportRequestInput } from "@/types/support";





export function useCreateSupportRequest(scenario?: ApiScenario) {
  return useMutation({
              mutationFn: (input: CreateSupportRequestInput) =>
                  createSupportRequest(input, scenario)
    });
}


