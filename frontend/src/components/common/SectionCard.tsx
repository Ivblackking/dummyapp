import type { PropsWithChildren } from "react";

interface SectionCardProps extends PropsWithChildren {
  title?: string;
  description?: string;
  className?: string;
}

export default function SectionCard({ title, description, className, children }: SectionCardProps) {
  return (
    <div className={`rounded-lg border border-slate-200 bg-white p-6 shadow-sm ${className ?? ""}`}>
      {title && <h2 className="text-xl font-semibold text-slate-800">{title}</h2>}
      {description && <p className="mt-2 text-sm text-slate-600">{description}</p>}
      {children}
    </div>
  );
}
