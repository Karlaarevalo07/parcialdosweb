type Props = {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
};

export default function Pagination({ page, totalPages, onChange }: Props) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}>
  <button disabled={page <= 1} onClick={() => onChange(page - 1)}>« Anterior</button>
  <span>Página {page} de {totalPages}</span>
  <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Siguiente »</button>
    </div>
  );
}
