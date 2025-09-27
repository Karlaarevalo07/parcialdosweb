import React from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  focusRef?: React.RefObject<HTMLDivElement>;
};

export default function Modal({ open, onClose, children, focusRef }: Props) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
      aria-modal="true"
      role="dialog"
    >
      <div
        ref={focusRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        style={{ background: "#fff", width: "100%", maxWidth: 560, borderRadius: 8, padding: 16 }}
      >
        <button
          onClick={onClose}
          aria-label="Cerrar"
          style={{ float: "right", border: "none", background: "transparent", fontSize: 18 }}
        >
          ✖
        </button>
        {children}
      </div>
    </div>
  );
}
