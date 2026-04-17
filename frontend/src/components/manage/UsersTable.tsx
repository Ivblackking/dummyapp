import type { User } from "../../types";

interface UsersTableProps {
  users: User[];
  editingUserId: number | null;
  onStartEdit: (userId: number) => void;
  onFieldChange: (userId: number, field: "first_name" | "last_name" | "email" | "age", value: string) => void;
  onSave: (user: User) => Promise<void>;
  onDelete: (userId: number) => Promise<void>;
}

export default function UsersTable({
  users,
  editingUserId,
  onStartEdit,
  onFieldChange,
  onSave,
  onDelete
}: UsersTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-left">
          <tr>
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">First Name</th>
            <th className="px-4 py-3">Last Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Age</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-t border-slate-100">
              <td className="px-4 py-3">{user.id}</td>
              <td className="px-4 py-3">
                {editingUserId === user.id ? (
                  <input
                    className="w-full rounded border border-slate-300 px-2 py-1"
                    value={user.first_name}
                    onChange={(event) => onFieldChange(user.id, "first_name", event.target.value)}
                  />
                ) : (
                  user.first_name
                )}
              </td>
              <td className="px-4 py-3">
                {editingUserId === user.id ? (
                  <input
                    className="w-full rounded border border-slate-300 px-2 py-1"
                    value={user.last_name}
                    onChange={(event) => onFieldChange(user.id, "last_name", event.target.value)}
                  />
                ) : (
                  user.last_name
                )}
              </td>
              <td className="px-4 py-3">
                {editingUserId === user.id ? (
                  <input
                    className="w-full rounded border border-slate-300 px-2 py-1"
                    value={user.email}
                    onChange={(event) => onFieldChange(user.id, "email", event.target.value)}
                  />
                ) : (
                  user.email
                )}
              </td>
              <td className="px-4 py-3">
                {editingUserId === user.id ? (
                  <input
                    type="number"
                    className="w-full rounded border border-slate-300 px-2 py-1"
                    value={user.age ?? ""}
                    onChange={(event) => onFieldChange(user.id, "age", event.target.value)}
                  />
                ) : (
                  user.age ?? "-"
                )}
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  {editingUserId === user.id ? (
                    <button
                      type="button"
                      className="rounded bg-emerald-600 px-3 py-1 text-white"
                      onClick={() => onSave(user)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="rounded bg-indigo-600 px-3 py-1 text-white"
                      onClick={() => onStartEdit(user.id)}
                    >
                      Edit
                    </button>
                  )}

                  <button
                    type="button"
                    className="rounded bg-red-600 px-3 py-1 text-white"
                    onClick={() => onDelete(user.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
