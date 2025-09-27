import { useNavigate } from "react-router-dom";
import { useModal } from "../hooks/useModal";
import { usePosts } from "../hooks/usePosts";
import Loader from "../components/Loader";
import SearchBox from "../components/SearchBox";
import Pagination from "../components/Pagination";
import PostTable from "../components/PostTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import PostForm from "../components/PostForm";
import type { Post } from "../types/index";

export default function Home() {
  const nav = useNavigate();
  const { items, loading, error, query, setQuery, page, setPage, totalPages, update, remove } = usePosts();
  const editModal = useModal<Post>();
  const confirm = useModal<number>();

  return (
    <div style={{ padding: 16 }}>
  <h1>Mensajes</h1>

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
        <SearchBox value={query} onChange={setQuery} />
        <button onClick={() => nav("/nuevo")} style={{ padding: "8px 12px" }}>Añadir</button>
      </div>

  {loading && <Loader />}
  {error && <p style={{ color: "#e53935" }}>Ocurrió un error al cargar los mensajes</p>}

      <PostTable
        posts={items}
        onEdit={(p) => editModal.openWith(p)}
        onDelete={(id) => confirm.openWith(id)}
      />

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      {/* Editar */}
  <Modal open={editModal.open} onClose={editModal.close} focusRef={editModal.focusRef as React.RefObject<HTMLDivElement>}>
        {editModal.data && (
          <>
            <h3>Editar post #{editModal.data.id}</h3>
              <PostForm
                mode="edit"
                initial={editModal.data}
                submitLabel="Actualizar"
                onSubmit={async (changes) => {
                  await update(editModal.data!.id, changes);
                  editModal.close();
                }}
              />
          </>
        )}
      </Modal>

      {/* Confirmar eliminar */}
      <ConfirmDialog
        open={confirm.open}
        onCancel={confirm.close}
        onConfirm={async () => {
          const id = confirm.data!;
          await remove(id);
          confirm.close();
        }}
      />
    </div>
  );
}
