// Tüm sayfaların ortak iskeleti: üst menü ve içerik alanı.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Toaster } from "@/components/ui/Toaster";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etkinlik Kayıt",
  description: "Etkinlik oluşturma, katılımcı kaydı ve check-in uygulaması",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-theme, sayfa çizilmeden önce THEME_INIT_SCRIPT ile ayarlanır.
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          İçeriğe geç
        </a>
        <Toaster>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
        </Toaster>
      </body>
    </html>
  );
}
