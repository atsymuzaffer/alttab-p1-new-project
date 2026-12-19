// Form hata eşleştirme testleri: her doğrulama mesajı bir alana düşmeli.
import { describe, expect, test } from "vitest";
import { groupErrors } from "@/lib/form-errors";
import { validateEvent, validateRegistration } from "@/lib/validation";

function errorsOf(result: { ok: boolean; errors?: string[] }) {
  return result.ok ? [] : (result.errors ?? []);
}

describe("groupErrors", () => {
  test("etkinlik doğrulama mesajlarının tümü bir alana eşlenir", () => {
    const errors = errorsOf(
      validateEvent({ capacity: "0", description: "a".repeat(501) }),
    );
    expect(groupErrors(errors)).toEqual({
      fields: {
        title: "Başlık boş olamaz.",
        date: "Geçerli bir tarih girin.",
        location: "Yer boş olamaz.",
        capacity: "Kontenjan 1 veya daha büyük bir tam sayı olmalı.",
        description: "Açıklama en fazla 500 karakter olabilir.",
      },
      general: [],
    });
  });

  test("geçmiş tarih hatası tarih alanına düşer", () => {
    const errors = errorsOf(
      validateEvent(
        { title: "A", date: "2030-01-01", location: "B", capacity: 1 },
        "2030-01-02",
      ),
    );
    expect(groupErrors(errors).fields).toEqual({
      date: "Etkinlik tarihi bugünden önce olamaz.",
    });
  });

  test("kayıt doğrulama mesajları ad soyad ve e-posta alanlarına düşer", () => {
    expect(groupErrors(errorsOf(validateRegistration({}))).fields).toEqual({
      fullName: "Ad soyad boş olamaz.",
      email: "E-posta boş olamaz.",
    });
    expect(
      groupErrors(errorsOf(validateRegistration({ fullName: "A", email: "x" })))
        .fields,
    ).toEqual({ email: "Geçerli bir e-posta adresi girin." });
  });

  test("alana ait olmayan mesajlar genel hata olarak kalır", () => {
    expect(
      groupErrors([
        "Bu etkinliğin kontenjanı doldu, yeni kayıt alınamıyor.",
        "Ad soyad boş olamaz.",
      ]),
    ).toEqual({
      fields: { fullName: "Ad soyad boş olamaz." },
      general: ["Bu etkinliğin kontenjanı doldu, yeni kayıt alınamıyor."],
    });
  });
});
