import type { FormEvent } from "react";

interface PostFormState {
  user_id: string;
  title: string;
  body: string;
  views: string;
  likes: string;
  dislikes: string;
  tags: string;
}

interface PostCreateFormProps {
  values: PostFormState;
  onChange: (next: PostFormState) => void;
  onSubmit: (event: FormEvent) => void;
}

export default function PostCreateForm({ values, onChange, onSubmit }: PostCreateFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-4"
    >
      <input
        required
        type="number"
        placeholder="User ID"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.user_id}
        onChange={(event) => onChange({ ...values, user_id: event.target.value })}
      />
      <input
        required
        placeholder="Title"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.title}
        onChange={(event) => onChange({ ...values, title: event.target.value })}
      />
      <input
        required
        placeholder="Tags (comma separated)"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.tags}
        onChange={(event) => onChange({ ...values, tags: event.target.value })}
      />
      <button type="submit" className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
        Add post
      </button>
      <textarea
        required
        placeholder="Body"
        className="md:col-span-4 rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.body}
        onChange={(event) => onChange({ ...values, body: event.target.value })}
      />
    </form>
  );
}
