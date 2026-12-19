// Açık/koyu tema tercihi: tarayıcıda saklanan değer ve sayfa yüklenmeden uygulanan betik.

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "etkinlik-kayit:theme";

// Saklanan değer geçersizse undefined döner; o zaman sistem tercihi kullanılır.
export function parseTheme(value: unknown): Theme | undefined {
  return value === "light" || value === "dark" ? value : undefined;
}

export function resolveTheme(stored: unknown, prefersDark: boolean): Theme {
  return parseTheme(stored) ?? (prefersDark ? "dark" : "light");
}

export function nextTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}

// <head> içinde çalışır; sayfa çizilmeden temayı ayarlar, böylece ekran yanıp sönmez.
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var t=s==="light"||s==="dark"?s:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;
