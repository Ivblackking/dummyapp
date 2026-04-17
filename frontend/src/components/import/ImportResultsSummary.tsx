import type { ImportResponse } from "../../types";

interface ImportResultsSummaryProps {
  userImportResult: ImportResponse | null;
  postImportResult: ImportResponse | null;
}

export default function ImportResultsSummary({
  userImportResult,
  postImportResult
}: ImportResultsSummaryProps) {
  if (!userImportResult && !postImportResult) {
    return null;
  }

  return (
    <>
      <h3 className="text-base font-semibold text-slate-800">Import results</h3>
      {userImportResult && (
        <p className="mt-2 text-sm text-slate-600">
          Users: received {userImportResult.received}, created {userImportResult.created}, skipped{" "}
          {userImportResult.skipped}
        </p>
      )}
      {postImportResult && (
        <p className="mt-1 text-sm text-slate-600">
          Posts: received {postImportResult.received}, created {postImportResult.created}, skipped{" "}
          {postImportResult.skipped}
        </p>
      )}
    </>
  );
}
