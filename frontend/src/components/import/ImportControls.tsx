interface ImportControlsProps {
  limit: number;
  isBusy: boolean;
  onLimitChange: (value: number) => void;
  onPreview: () => void;
  onImportUsers: () => void;
  onImportPosts: () => void;
  onClearDb: () => void;
}

export default function ImportControls({
  limit,
  isBusy,
  onLimitChange,
  onPreview,
  onImportUsers,
  onImportPosts,
  onClearDb
}: ImportControlsProps) {
  return (
    <>
      <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="limit">
        Records limit
      </label>
      <input
        id="limit"
        type="number"
        min={1}
        max={300}
        className="w-40 rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={limit}
        onChange={(event) => onLimitChange(Number(event.target.value))}
      />
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          onClick={onPreview}
          disabled={isBusy}
        >
          Retrieve preview
        </button>
        <button
          type="button"
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          onClick={onImportUsers}
          disabled={isBusy}
        >
          Import users
        </button>
        <button
          type="button"
          className="rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          onClick={onImportPosts}
          disabled={isBusy}
        >
          Import posts
        </button>
        <button
          type="button"
          className="rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          onClick={onClearDb}
          disabled={isBusy}
        >
          Clear DB
        </button>
      </div>
    </>
  );
}
