import { useState } from "react";
import { validatePost } from "../utils/validators";
import type { NewPost, Post } from "../types/index";

type Props =
  | {
      mode: "create";
      initial?: undefined;
      onSubmit: (data: NewPost) => void;
      submitLabel?: string;
    }
  | {
      mode: "edit";
      initial: Post; // para editar sí necesitamos el objeto completo (id incluido)
      onSubmit: (changes: Partial<Post>) => void;
      submitLabel?: string;
    };

export default function PostForm(props: Props) {
  const { submitLabel = props.mode === "create" ? "Crear" : "Actualizar" } = props;

  const [title, setTitle] = useState(props.initial?.title ?? "");
  const [body, setBody] = useState(props.initial?.body ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handle = (e: React.FormEvent) => {
    e.preventDefault();

    // validaciones mínimas
    const errs = validatePost({ title, body, userId: 1 });
    if (Object.keys(errs).length) return setErrors(errs);

    if (props.mode === "create") {
      const payload: NewPost = { userId: 1, title, body };
      props.onSubmit(payload);
      setTitle("");
      setBody("");
    } else {
      const payload: Partial<Post> = { id: props.initial.id, title, body };
      props.onSubmit(payload);
    }
  };

  return (
    <form onSubmit={handle} style={{ display: "grid", gap: 8 }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título"
      />
      {errors.title && <small style={{ color: "#e53935" }}>{errors.title}</small>}

      <textarea
        rows={5}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Contenido"
      />
      {errors.body && <small style={{ color: "#e53935" }}>{errors.body}</small>}

      <button style={{ background: "#1976d2", color: "#fff", padding: "8px 12px" }}>
        {submitLabel}
      </button>
    </form>
  );
}
