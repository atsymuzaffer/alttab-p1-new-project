// Formların çağırdığı Server Actions. Kurallar lib/services.ts içindedir.
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  cancelRegistration,
  checkIn,
  createEvent,
  registerAttendee,
} from "@/lib/services";

export interface FormState {
  errors: string[];
  values: Record<string, string>; // hata olunca formda korunacak değerler
  success?: string; // başarılı işlemde gösterilecek bildirim
}

// Buton ile tetiklenen işlemlerin sonucu; arayüz bildirim göstermek için kullanır.
export type ActionResult =
  { ok: true; message: string } | { ok: false; message: string };

export async function createEventAction(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = readValues(formData);
  const result = createEvent(values);
  if (!result.ok) return { errors: result.errors, values };

  revalidatePath("/");
  redirect(`/events/${result.value.id}`);
}

export async function registerAttendeeAction(
  eventId: number,
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = readValues(formData);
  const result = registerAttendee(eventId, values);
  if (!result.ok) return { errors: result.errors, values };

  revalidatePath(`/events/${eventId}`);
  return {
    errors: [],
    values: {},
    success: `${result.value.fullName} etkinliğe kaydedildi.`,
  };
}

export async function checkInAction(
  eventId: number,
  registrationId: number,
): Promise<ActionResult> {
  const result = checkIn(registrationId);
  revalidatePath(`/events/${eventId}`);
  if (!result.ok) return { ok: false, message: result.errors.join(" ") };
  return {
    ok: true,
    message: `${result.value.fullName} için check-in yapıldı.`,
  };
}

export async function cancelRegistrationAction(
  eventId: number,
  registrationId: number,
): Promise<ActionResult> {
  const result = cancelRegistration(registrationId);
  revalidatePath(`/events/${eventId}`);
  if (!result.ok) return { ok: false, message: result.errors.join(" ") };
  return { ok: true, message: `${result.value.fullName} kaydı iptal edildi.` };
}

function readValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  formData.forEach((value, name) => {
    if (typeof value === "string") values[name] = value;
  });
  return values;
}
