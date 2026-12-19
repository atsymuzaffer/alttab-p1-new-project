// Etkinlik oluşturma formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { createEventAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import { Button } from "./ui/Button";
import { Input, Textarea } from "./ui/Field";

export function EventForm() {
  const [state, formAction, isPending] = useActionState(createEventAction, {
    errors: [],
    values: {},
  });

  return (
    <form action={formAction} className="form" noValidate>
      <FormErrors errors={state.errors} />
      <Input label="Başlık" name="title" defaultValue={state.values.title} />
      <Input
        label="Tarih"
        name="date"
        type="date"
        defaultValue={state.values.date}
      />
      <Input label="Yer" name="location" defaultValue={state.values.location} />
      <Input
        label="Kontenjan"
        name="capacity"
        type="number"
        min={1}
        defaultValue={state.values.capacity}
      />
      <Textarea
        label="Açıklama"
        optional
        hint="En fazla 500 karakter."
        name="description"
        rows={4}
        defaultValue={state.values.description}
      />
      <div>
        <Button icon="plus" disabled={isPending}>
          Etkinliği oluştur
        </Button>
      </div>
    </form>
  );
}
