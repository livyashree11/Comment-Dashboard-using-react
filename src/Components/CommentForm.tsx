import React, { useState } from "react";
import type { NewComment } from "../types";

interface CommentFormProps {
  onAdd: (data: NewComment) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  body?: string;
}

const initialState: NewComment = {
  name: "",
  email: "",
  body: "",
};

const CommentForm: React.FC<CommentFormProps> = ({ onAdd }) => {
  const [form, setForm] = useState<NewComment>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.body.trim()) newErrors.body = "Body is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onAdd(form);
    setForm(initialState);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
     
      <div className="space-y-1">
        <label className="block text-sm font-medium">Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.name && (
          <p className="text-xs text-red-600">{errors.name}</p>
        )}
      </div>

   
      <div className="space-y-1">
        <label className="block text-sm font-medium">Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.email && (
          <p className="text-xs text-red-600">{errors.email}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium">Body</label>
        <textarea
          name="body"
          rows={4}
          value={form.body}
          onChange={handleChange}
          className="w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.body && (
          <p className="text-xs text-red-600">{errors.body}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
      >
        Add Comment
      </button>
    </form>
  );
};

export default CommentForm;
