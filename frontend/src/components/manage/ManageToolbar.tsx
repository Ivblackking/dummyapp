import type { ManageTab, PostSortField, SortOrder, UserSortField } from "../../types";

const userSortFields: UserSortField[] = ["id", "first_name", "last_name", "email"];
const postSortFields: PostSortField[] = ["id", "title", "views"];

interface ManageToolbarProps {
  tab: ManageTab;
  order: SortOrder;
  limit: number;
  userSortBy: UserSortField;
  postSortBy: PostSortField;
  onTabChange: (tab: ManageTab) => void;
  onOrderChange: (order: SortOrder) => void;
  onLimitChange: (limit: number) => void;
  onUserSortChange: (sortBy: UserSortField) => void;
  onPostSortChange: (sortBy: PostSortField) => void;
}

export default function ManageToolbar({
  tab,
  order,
  limit,
  userSortBy,
  postSortBy,
  onTabChange,
  onOrderChange,
  onLimitChange,
  onUserSortChange,
  onPostSortChange
}: ManageToolbarProps) {
  const activeSort = tab === "users" ? userSortBy : postSortBy;
  const fields = tab === "users" ? userSortFields : postSortFields;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={`rounded-md px-4 py-2 text-sm font-medium ${
          tab === "users" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"
        }`}
        onClick={() => onTabChange("users")}
      >
        Users
      </button>
      <button
        type="button"
        className={`rounded-md px-4 py-2 text-sm font-medium ${
          tab === "posts" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"
        }`}
        onClick={() => onTabChange("posts")}
      >
        Posts
      </button>

      <select
        className="ml-auto rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={activeSort}
        onChange={(event) => {
          if (tab === "users") {
            onUserSortChange(event.target.value as UserSortField);
          } else {
            onPostSortChange(event.target.value as PostSortField);
          }
        }}
      >
        {fields.map((field) => (
          <option key={field} value={field}>
            Sort by {field}
          </option>
        ))}
      </select>

      <input
        type="number"
        min={1}
        max={300}
        className="w-24 rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={limit}
        onChange={(event) => {
          const nextValue = Number(event.target.value);
          if (Number.isNaN(nextValue)) {
            return;
          }
          onLimitChange(nextValue);
        }}
      />

      <select
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={order}
        onChange={(event) => onOrderChange(event.target.value as SortOrder)}
      >
        <option value="asc">ASC</option>
        <option value="desc">DESC</option>
      </select>
    </div>
  );
}
