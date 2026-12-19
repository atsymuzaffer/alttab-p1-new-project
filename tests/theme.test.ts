// Tema tercihi testleri: saklanan değer, sistem tercihi ve başlangıç betiği.
import { afterEach, describe, expect, test, vi } from "vitest";
import {
  nextTheme,
  parseTheme,
  resolveTheme,
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
} from "@/lib/theme";

describe("tema", () => {
  test("yalnızca light ve dark geçerli kabul edilir", () => {
    expect(parseTheme("light")).toBe("light");
    expect(parseTheme("dark")).toBe("dark");
    expect(parseTheme("blue")).toBeUndefined();
    expect(parseTheme(null)).toBeUndefined();
  });

  test("saklanan tercih sistem tercihinin önüne geçer", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  test("tercih yoksa sistem tercihi kullanılır", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(undefined, false)).toBe("light");
  });

  test("nextTheme temalar arasında geçiş yapar", () => {
    expect(nextTheme("light")).toBe("dark");
    expect(nextTheme("dark")).toBe("light");
  });
});

describe("THEME_INIT_SCRIPT", () => {
  afterEach(() => vi.unstubAllGlobals());

  function run(stored: string | null, prefersDark: boolean) {
    const root = { dataset: {} as Record<string, string> };
    vi.stubGlobal("document", { documentElement: root });
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => (key === THEME_STORAGE_KEY ? stored : null),
    });
    vi.stubGlobal("matchMedia", () => ({ matches: prefersDark }));
    new Function(THEME_INIT_SCRIPT)();
    return root.dataset.theme;
  }

  test("saklanan temayı sayfaya uygular", () => {
    expect(run("dark", false)).toBe("dark");
    expect(run("light", true)).toBe("light");
  });

  test("tercih yoksa sistem temasını uygular", () => {
    expect(run(null, true)).toBe("dark");
    expect(run("bozuk", false)).toBe("light");
  });
});
