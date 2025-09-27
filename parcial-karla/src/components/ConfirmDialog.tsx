import Modal from "./Modal";

type Props = {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({ open, onConfirm, onCancel }: Props) {
  return (
    <Modal open={open} onClose={onCancel}>
      <div style={{ paddingTop: 8 }}>
        <h3>¿Seguro que deseas eliminar?</h3>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button onClick={onConfirm} style={{ background: "#e53935", color: "#fff", padding: "6px 12px" }}>
            Sí, eliminar
          </button>
          <button onClick={onCancel} style={{ background: "#e0e0e0", padding: "6px 12px" }}>
            Cancelar
          </button>
        </div>
      </div>
    </Modal>
  );
}
