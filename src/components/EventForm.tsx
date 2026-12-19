// Etkinlik oluşturma formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState, useState } from "react";
import { createEventAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import { useFormFeedback } from "./useFormFeedback";
import { Button, ButtonLink } from "./ui/Button";
import { Input, Textarea } from "./ui/Field";

const DESCRIPTION_MAX_LENGTH = 500;

// today: tarih seçicide geçmiş günleri kapatmak için sunucudan gelir.
export function EventForm({ today }: { today: string }) {
  const [state, formAction, isPending] = useActionState(createEventAction, {
    errors: [],
    values: {},
  });
  const { formRef, fields, general } = useFormFeedback(state);
  const [descriptionLength, setDescriptionLength] = useState(0);

  return (
    <form ref={formRef} action={formAction} className="form" noValidate>
      <FormErrors errors={general} />
      <Input
        label="Başlık"
        name="title"
        placeholder="Örn. Yapay Zeka Atölyesi"
        defaultValue={state.values.title}
        error={fields.title}
        required
      />
      <div className="form-row">
        <Input
          label="Tarih"
          name="date"
          type="date"
          min={today}
          defaultValue={state.values.date}
          error={fields.date}
          hint="Bugün veya sonrası olmalı."
          required
        />
        <Input
          label="Kontenjan"
          name="capacity"
          type="number"
          inputMode="numeric"
          min={1}
          placeholder="Örn. 30"
          defaultValue={state.values.capacity}
          error={fields.capacity}
          required
        />
      </div>
      <Input
        label="Yer"
        name="location"
        placeholder="Örn. İstanbul"
        defaultValue={state.values.location}
        error={fields.location}
        required
      />
      <Textarea
        label="Açıklama"
        optional
        name="description"
        rows={4}
        placeholder="Katılımcılar etkinlikte neler bulacak?"
        defaultValue={state.values.description}
        error={fields.description}
        hint={`${descriptionLength} / ${DESCRIPTION_MAX_LENGTH} karakter`}
        onChange={(e) => setDescriptionLength(e.target.value.length)}
      />
      <div className="form-actions">
        <ButtonLink href="/" variant="secondary">
          Vazgeç
        </ButtonLink>
        <Button icon="plus" disabled={isPending}>
          {isPending ? "Oluşturuluyor…" : "Etkinliği oluştur"}
        </Button>
      </div>
    </form>
  );
}
