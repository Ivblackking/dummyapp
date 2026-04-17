interface ImportControlsProps {
  limit: number;
  skip: number;
  isBusy: boolean;
  onLimitChange: (value: number) => void;
  onSkipChange: (value: number) => void;
  onPreview: () => void;
  onImportUsers: () => void;
  onImportPosts: () => void;
  onClearDb: () => void;
}

export default function ImportControls({
  limit,
  skip,
  isBusy,
  onLimitChange,
  onSkipChange,
  onPreview,
  onImportUsers,
  onImportPosts,
  onClearDb
}: ImportControlsProps) {
  return (
    <>
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="limit">
            Records limit
          </label>
          <input
            id="limit"
            type="number"
            min={1}
            max={100}
            className="w-40 rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={limit}
            onChange={(event) => onLimitChange(Number(event.target.value))}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="skip">
            Skip
          </label>
          <input
            id="skip"
            type="number"
            min={0}
            className="w-40 rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={skip}
            onChange={(event) => onSkipChange(Number(event.target.value))}
          />
        </div>
      </div>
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
