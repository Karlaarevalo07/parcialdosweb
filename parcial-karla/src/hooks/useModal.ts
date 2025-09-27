import { useEffect, useRef, useState } from "react";

export function useModal<T = unknown>() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<T | null>(null);
  const focusRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open]);

  const openWith = (payload?: T) => {
    setData((payload ?? null) as T | null);
    setOpen(true);
    setTimeout(() => focusRef.current?.focus(), 0);
  };
  const close = () => setOpen(false);

  return { open, openWith, close, data, focusRef };
}
