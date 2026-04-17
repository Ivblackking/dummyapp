import type { FormEvent } from "react";

interface UserFormState {
  first_name: string;
  last_name: string;
  email: string;
  age: string;
}

interface UserCreateFormProps {
  values: UserFormState;
  onChange: (next: UserFormState) => void;
  onSubmit: (event: FormEvent) => void;
}

export default function UserCreateForm({ values, onChange, onSubmit }: UserCreateFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-5"
    >
      <input
        required
        placeholder="First name"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.first_name}
        onChange={(event) => onChange({ ...values, first_name: event.target.value })}
      />
      <input
        required
        placeholder="Last name"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.last_name}
        onChange={(event) => onChange({ ...values, last_name: event.target.value })}
      />
      <input
        required
        type="email"
        placeholder="Email"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.email}
        onChange={(event) => onChange({ ...values, email: event.target.value })}
      />
      <input
        placeholder="Age"
        type="number"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        value={values.age}
        onChange={(event) => onChange({ ...values, age: event.target.value })}
      />
      <button type="submit" className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
        Add user
      </button>
    </form>
  );
}
