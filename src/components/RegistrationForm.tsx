// Katılımcı kayıt formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { registerAttendeeAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import { useFormFeedback } from "./useFormFeedback";
import { Button } from "./ui/Button";
import { Input } from "./ui/Field";

export function RegistrationForm({ eventId }: { eventId: number }) {
  const [state, formAction, isPending] = useActionState(
    registerAttendeeAction.bind(null, eventId),
    { errors: [], values: {} },
  );
  const { formRef, fields, general } = useFormFeedback(state);

  return (
    <form ref={formRef} action={formAction} className="form" noValidate>
      <FormErrors errors={general} />
      <Input
        label="Ad soyad"
        name="fullName"
        autoComplete="name"
        placeholder="Örn. Ayşe Yılmaz"
        defaultValue={state.values.fullName}
        error={fields.fullName}
        required
      />
      <Input
        label="E-posta"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="ornek@eposta.com"
        defaultValue={state.values.email}
        error={fields.email}
        required
      />
      <Button icon="userPlus" disabled={isPending} className="btn-block">
        {isPending ? "Kaydediliyor…" : "Kaydet"}
      </Button>
    </form>
  );
}
