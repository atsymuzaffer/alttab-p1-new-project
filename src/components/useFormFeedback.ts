// Form gönderildikten sonra: ilk hatalı alana odaklanır, başarı mesajını bildirim olarak gösterir.
"use client";

import { useEffect, useRef } from "react";
import type { FormState } from "@/app/actions";
import { groupErrors } from "@/lib/form-errors";
import { useToast } from "./ui/Toaster";

export function useFormFeedback(state: FormState) {
  const formRef = useRef<HTMLFormElement>(null);
  const notify = useToast();

  useEffect(() => {
    if (state.success) notify("success", state.success);
    if (state.errors.length > 0) {
      formRef.current
        ?.querySelector<HTMLElement>("[aria-invalid='true']")
        ?.focus();
    }
  }, [state, notify]);

  return { formRef, ...groupErrors(state.errors) };
}
