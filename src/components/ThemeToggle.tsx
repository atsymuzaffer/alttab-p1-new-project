// Açık/koyu tema düğmesi. Tema <html data-theme> üzerinde tutulur ve tarayıcıda saklanır.
"use client";

import { useSyncExternalStore } from "react";
import {
  nextTheme,
  parseTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";
import { Icon } from "./ui/Icon";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function readTheme(): Theme {
  return parseTheme(document.documentElement.dataset.theme) ?? "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => null);
  const target = nextTheme(theme ?? "light");
  const label = target === "dark" ? "Koyu temaya geç" : "Açık temaya geç";

  function toggle() {
    document.documentElement.dataset.theme = target;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, target);
    } catch {
      // Gizli sekmede saklama başarısız olabilir; tema yine de bu oturumda değişir.
    }
  }

  return (
    <button
      type="button"
      className="btn btn-ghost btn-md btn-icon"
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} />
    </button>
  );
}
