import type { Post } from "../types/index";

type Props = {
  posts: Post[];
  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
};

export default function PostTable({ posts, onEdit, onDelete }: Props) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }}>
      <thead>
        <tr>
          <th style={{ border: "1px solid #ddd", padding: 8 }}>IDENTIFICACIÓN</th>
          <th style={{ border: "1px solid #ddd", padding: 8 }}>Título</th>
          <th style={{ border: "1px solid #ddd", padding: 8, width: 200 }}>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((p) => (
          <tr key={p.id}>
            <td style={{ border: "1px solid #ddd", padding: 8 }}>{p.id}</td>
            <td style={{ border: "1px solid #ddd", padding: 8 }}>{p.title}</td>
            <td style={{ border: "1px solid #ddd", padding: 8, display: "flex", gap: 8 }}>
              <button onClick={() => onEdit(p)}>Editar</button>
              <button onClick={() => onDelete(p.id)} style={{ background: "#e53935", color: "#fff" }}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
