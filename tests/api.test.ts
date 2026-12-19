// API testleri: Route Handler fonksiyonları sunucu açmadan doğrudan çağrılır.
import { afterEach, describe, expect, test, vi } from "vitest";
import { GET as getEvent } from "@/app/api/events/[id]/route";
import { POST as postRegistration } from "@/app/api/events/[id]/registrations/route";
import { GET as getEvents, POST as postEvent } from "@/app/api/events/route";
import { POST as postCheckIn } from "@/app/api/registrations/[id]/check-in/route";
import { DELETE as deleteRegistration } from "@/app/api/registrations/[id]/route";
import { checkIn, getEventDetail } from "@/lib/services";
import {
  addAttendee,
  addEvent,
  unwrap,
  setupTemporaryDatabase,
  validAttendee,
  validEvent,
} from "./helpers";

setupTemporaryDatabase();

const URL = "http://localhost/api";

function postRequest(body: string = ""): Request {
  return new Request(URL, { method: "POST", body });
}

function context(id: number | string) {
  return { params: Promise.resolve({ id: String(id) }) };
}

describe("/api/events", () => {
  test("GET etkinlik listesini döndürür", async () => {
    const event = addEvent();
    const response = await getEvents();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([{ ...event, registeredCount: 0 }]);
  });

  test("POST etkinlik oluşturur ve 201 döndürür", async () => {
    const response = await postEvent(postRequest(JSON.stringify(validEvent)));

    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject(validEvent);
  });

  test("POST geçersiz kontenjanda 400 ve hata mesajı döndürür", async () => {
    const body = JSON.stringify({ ...validEvent, capacity: 0 });
    const response = await postEvent(postRequest(body));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      errors: ["Kontenjan 1 veya daha büyük bir tam sayı olmalı."],
    });
  });

  describe("geçmiş tarih kuralı", () => {
    const NOW = new Date("2030-05-20T09:00:00Z");

    afterEach(() => {
      vi.useRealTimers();
    });

    test("POST bugünden önceki tarihte 400 ve hata mesajı döndürür", async () => {
      vi.useFakeTimers({ toFake: ["Date"], now: NOW });
      const body = JSON.stringify({ ...validEvent, date: "2030-05-19" });
      const response = await postEvent(postRequest(body));

      expect(response.status).toBe(400);
      expect(await response.json()).toEqual({
        errors: ["Etkinlik tarihi bugünden önce olamaz."],
      });
    });

    test("POST bugünün tarihiyle etkinlik oluşturur", async () => {
      vi.useFakeTimers({ toFake: ["Date"], now: NOW });
      const body = JSON.stringify({ ...validEvent, date: "2030-05-20" });
      const response = await postEvent(postRequest(body));

      expect(response.status).toBe(201);
      expect(await response.json()).toMatchObject({ date: "2030-05-20" });
    });
  });

  test("POST açıklamayı kaydeder ve yanıtta döndürür", async () => {
    const body = JSON.stringify({ ...validEvent, description: "Tanıtım" });
    const response = await postEvent(postRequest(body));

    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ description: "Tanıtım" });
  });

  test("POST açıklama yoksa boş açıklama döndürür", async () => {
    const response = await postEvent(postRequest(JSON.stringify(validEvent)));
    expect(await response.json()).toMatchObject({ description: "" });
  });

  test("POST 500 karakterden uzun açıklamada 400 döndürür", async () => {
    const body = JSON.stringify({
      ...validEvent,
      description: "a".repeat(501),
    });
    const response = await postEvent(postRequest(body));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      errors: ["Açıklama en fazla 500 karakter olabilir."],
    });
  });

  test.each(["bu json değil", "null"])(
    "POST bozuk gövdede 400 döndürür: %j",
    async (body) => {
      const response = await postEvent(postRequest(body));
      expect(response.status).toBe(400);
    },
  );
});

describe("/api/events/[id]", () => {
  test("GET etkinliği, katılımcıları ve özeti döndürür", async () => {
    const event = addEvent();
    const registration = addAttendee(event.id);
    const response = await getEvent(new Request(URL), context(event.id));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      event,
      registrations: [registration],
      summary: { registered: 1, checkedIn: 0, available: 1 },
    });
  });

  test("GET etkinliğin açıklamasını döndürür", async () => {
    const event = addEvent({ description: "Tanıtım" });
    const response = await getEvent(new Request(URL), context(event.id));
    const body = await response.json();

    expect(body.event.description).toBe("Tanıtım");
  });

  test.each(["999", "abc"])(
    "GET olmayan etkinlikte 404 döndürür: %j",
    async (id) => {
      const response = await getEvent(new Request(URL), context(id));
      expect(response.status).toBe(404);
    },
  );
});

describe("/api/events/[id]/registrations", () => {
  const body = JSON.stringify(validAttendee);

  test("POST katılımcıyı kaydeder ve 201 döndürür", async () => {
    const event = addEvent();
    const response = await postRegistration(
      postRequest(body),
      context(event.id),
    );

    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject(validAttendee);
  });

  test("POST eksik bilgide 400 döndürür", async () => {
    const event = addEvent();
    const response = await postRegistration(
      postRequest("{}"),
      context(event.id),
    );
    expect(response.status).toBe(400);
  });

  test("POST dolu etkinlikte 409 döndürür", async () => {
    const event = addEvent({ capacity: 1 });
    addAttendee(event.id);
    const response = await postRegistration(
      postRequest(body),
      context(event.id),
    );

    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({
      errors: ["Bu etkinliğin kontenjanı doldu, yeni kayıt alınamıyor."],
    });
  });
});

describe("/api/registrations/[id]/check-in", () => {
  test("POST check-in yapar ve güncel kaydı döndürür", async () => {
    const registration = addAttendee(addEvent().id);
    const response = await postCheckIn(postRequest(), context(registration.id));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      ...registration,
      checkedInAt: expect.any(String),
    });
  });

  test("POST ikinci check-in denemesinde 409 döndürür", async () => {
    const registration = addAttendee(addEvent().id);
    await postCheckIn(postRequest(), context(registration.id));
    const response = await postCheckIn(postRequest(), context(registration.id));
    expect(response.status).toBe(409);
  });

  test("POST olmayan kayıtta 404 döndürür", async () => {
    const response = await postCheckIn(postRequest(), context(999));
    expect(response.status).toBe(404);
  });
});

describe("/api/registrations/[id]", () => {
  function deleteRequest(): Request {
    return new Request(URL, { method: "DELETE" });
  }

  test("DELETE kaydı iptal eder ve silinen kaydı döndürür", async () => {
    const event = addEvent();
    const registration = addAttendee(event.id);
    const response = await deleteRegistration(
      deleteRequest(),
      context(registration.id),
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(registration);
    expect(unwrap(getEventDetail(event.id)).registrations).toEqual([]);
  });

  test("DELETE check-in yapılmış kayıtta 409 döndürür", async () => {
    const registration = unwrap(checkIn(addAttendee(addEvent().id).id));
    const response = await deleteRegistration(
      deleteRequest(),
      context(registration.id),
    );

    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({
      errors: ["Check-in yapılmış kayıt iptal edilemez."],
    });
  });

  test.each(["999", "abc"])(
    "DELETE olmayan kayıtta 404 döndürür: %j",
    async (id) => {
      const response = await deleteRegistration(deleteRequest(), context(id));

      expect(response.status).toBe(404);
      expect(await response.json()).toEqual({ errors: ["Kayıt bulunamadı."] });
    },
  );
});
