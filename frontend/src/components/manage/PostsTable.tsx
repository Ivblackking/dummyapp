import type { Post } from "../../types";

interface PostsTableProps {
  posts: Post[];
  editingPostId: number | null;
  onStartEdit: (postId: number) => void;
  onFieldChange: (postId: number, field: "title" | "body", value: string) => void;
  onSave: (post: Post) => Promise<void>;
  onDelete: (postId: number) => Promise<void>;
}

export default function PostsTable({
  posts,
  editingPostId,
  onStartEdit,
  onFieldChange,
  onSave,
  onDelete
}: PostsTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-left">
          <tr>
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">User ID</th>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Body</th>
            <th className="px-4 py-3">Views</th>
            <th className="px-4 py-3">Likes</th>
            <th className="px-4 py-3">Dislikes</th>
            <th className="px-4 py-3">Tags</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="border-t border-slate-100">
              <td className="px-4 py-3">{post.id}</td>
              <td className="px-4 py-3">{post.user_id}</td>
              <td className="px-4 py-3">
                {editingPostId === post.id ? (
                  <input
                    className="w-full rounded border border-slate-300 px-2 py-1"
                    value={post.title}
                    onChange={(event) => onFieldChange(post.id, "title", event.target.value)}
                  />
                ) : (
                  post.title
                )}
              </td>
              <td className="px-4 py-3">
                {editingPostId === post.id ? (
                  <textarea
                    className="w-full rounded border border-slate-300 px-2 py-1"
                    value={post.body}
                    onChange={(event) => onFieldChange(post.id, "body", event.target.value)}
                  />
                ) : (
                  <span className="line-clamp-2">{post.body}</span>
                )}
              </td>
              <td className="px-4 py-3">{post.views}</td>
              <td className="px-4 py-3">{post.likes}</td>
              <td className="px-4 py-3">{post.dislikes}</td>
              <td className="px-4 py-3">{post.tags.join(", ")}</td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  {editingPostId === post.id ? (
                    <button
                      type="button"
                      className="rounded bg-emerald-600 px-3 py-1 text-white"
                      onClick={() => onSave(post)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="rounded bg-indigo-600 px-3 py-1 text-white"
                      onClick={() => onStartEdit(post.id)}
                    >
                      Edit
                    </button>
                  )}
                  <button
                    type="button"
                    className="rounded bg-red-600 px-3 py-1 text-white"
                    onClick={() => onDelete(post.id)}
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
