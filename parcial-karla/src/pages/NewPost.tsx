import { useNavigate } from "react-router-dom";
import { usePosts } from "../hooks/usePosts";
import PostForm from "../components/PostForm";
import type { NewPost } from "../types/index";

export default function NewPost() {
  const { add } = usePosts();
  const nav = useNavigate();

  const handleCreate = async (data: NewPost) => {
    await add(data);   // add espera NewPost; todo tipado
    nav("/");
  };

  return (
    <div style={{ padding: 16 }}>
      <h1>Nuevo Post</h1>
      <PostForm mode="create" onSubmit={handleCreate} submitLabel="Crear" />
    </div>
  );
}
