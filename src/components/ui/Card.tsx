// Kenarlıklı, hafif gölgeli içerik kutusu; isteğe bağlı başlık ve sağda eylem alanı.
import type { HTMLAttributes, ReactNode } from "react";

interface Props extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  padded?: boolean;
}

export function Card({
  title,
  description,
  actions,
  padded = true,
  className,
  children,
  ...props
}: Props) {
  return (
    <section
      className={["card", padded && "card-padded", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {(title || actions) && (
        <header className="card-header">
          <div>
            {title && <h2 className="card-title">{title}</h2>}
            {description && <p className="card-description">{description}</p>}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}
