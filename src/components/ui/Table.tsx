// Yatay kaydırılabilir tablo kabı. Satır ve hücreler için yerel tablo etiketleri kullanılır.
import type { ReactNode, TableHTMLAttributes } from "react";

interface Props extends TableHTMLAttributes<HTMLTableElement> {
  caption?: string;
  children: ReactNode;
}

export function Table({ caption, children, ...props }: Props) {
  return (
    <div className="table-wrapper">
      <table className="table" {...props}>
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  );
}
