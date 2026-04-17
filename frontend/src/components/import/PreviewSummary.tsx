import type { ImportPreview } from "../../types";

interface PreviewSummaryProps {
  preview: ImportPreview | null;
}

export default function PreviewSummary({ preview }: PreviewSummaryProps) {
  if (!preview) {
    return null;
  }

  return (
    <>
      <h3 className="text-base font-semibold text-slate-800">Preview result</h3>
      <p className="mt-2 text-sm text-slate-600">Users available: {preview.usersCount}</p>
      <p className="text-sm text-slate-600">Posts available: {preview.postsCount}</p>
    </>
  );
}
