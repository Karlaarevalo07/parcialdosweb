import type { NewPost } from "../types/index";

export function validatePost(input: Partial<NewPost>) {
  const errors: Record<string, string> = {};
  if (!input.title || input.title.trim().length < 3) {
    errors.title = "El título es requerido (mín. 3 car.).";
  }
  if (!input.body || input.body.trim().length < 10) {
    errors.body = "El contenido debe tener al menos 10 caracteres.";
  }
  return errors;
}
