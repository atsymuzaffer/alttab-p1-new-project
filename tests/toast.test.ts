// Bildirim listesi testleri: ekleme sırası, üst sınır ve kaldırma.
import { describe, expect, test } from "vitest";
import { addToast, MAX_TOASTS, removeToast, type Toast } from "@/lib/toast";

const toast = (id: number): Toast => ({
  id,
  tone: "success",
  message: `#${id}`,
});

describe("toast", () => {
  test("yeni bildirim sona eklenir", () => {
    expect(addToast([toast(1)], toast(2)).map((t) => t.id)).toEqual([1, 2]);
  });

  test("üst sınır aşılınca en eski bildirim düşer", () => {
    let toasts: Toast[] = [];
    for (let id = 1; id <= MAX_TOASTS + 2; id++)
      toasts = addToast(toasts, toast(id));
    expect(toasts.map((t) => t.id)).toEqual([3, 4, 5]);
  });

  test("removeToast yalnızca verilen bildirimi kaldırır", () => {
    expect(removeToast([toast(1), toast(2)], 1)).toEqual([toast(2)]);
    expect(removeToast([toast(1)], 99)).toEqual([toast(1)]);
  });
});
