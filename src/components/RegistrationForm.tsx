// Katılımcı kayıt formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { registerAttendeeAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import { Button } from "./ui/Button";
import { Input } from "./ui/Field";

export function RegistrationForm({ eventId }: { eventId: number }) {
  const [state, formAction, isPending] = useActionState(
    registerAttendeeAction.bind(null, eventId),
    { errors: [], values: {} },
  );

  return (
    <form action={formAction} className="form" noValidate>
      <FormErrors errors={state.errors} />
      <Input
        label="Ad soyad"
        name="fullName"
        defaultValue={state.values.fullName}
      />
      <Input
        label="E-posta"
        name="email"
        type="email"
        defaultValue={state.values.email}
      />
      <div>
        <Button icon="userPlus" disabled={isPending}>
          Kaydet
        </Button>
      </div>
    </form>
  );
}
