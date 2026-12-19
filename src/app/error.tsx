// Sayfa çizilirken beklenmeyen bir hata olursa gösterilir.
"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="card">
      <EmptyState
        icon="alert"
        title="Bir şeyler ters gitti"
        description="Sayfa yüklenirken beklenmeyen bir hata oluştu. Tekrar deneyebilir veya ana sayfaya dönebilirsiniz."
        action={
          <div className="form-actions">
            <ButtonLink href="/" variant="secondary">
              Ana sayfa
            </ButtonLink>
            <Button type="button" onClick={reset}>
              Tekrar dene
            </Button>
          </div>
        }
      />
    </div>
  );
}
