import { useEffect, useMemo, useReducer } from "react";
import { createPost, deletePost, getPosts, updatePost } from "../api/post";
import type { NewPost, Post } from "../types/index";

type State = {
  items: Post[];
  loading: boolean;
  error: string | null;
  query: string;
  page: number;
  pageSize: number;
};

type Action =
  | { type: "LOAD_START" }
  | { type: "LOAD_SUCCESS"; payload: Post[] }
  | { type: "LOAD_ERROR"; payload: string }
  | { type: "SET_QUERY"; payload: string }
  | { type: "SET_PAGE"; payload: number }
  | { type: "ADD"; payload: Post }
  | { type: "UPDATE"; payload: Post }
  | { type: "DELETE"; payload: number };

const initial: State = {
  items: [],
  loading: false,
  error: null,
  query: "",
  page: 1,
  pageSize: 10,
};

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case "LOAD_START":   return { ...state, loading: true, error: null };
    case "LOAD_SUCCESS": return { ...state, loading: false, items: a.payload };
    case "LOAD_ERROR":   return { ...state, loading: false, error: a.payload };
    case "SET_QUERY":    return { ...state, query: a.payload, page: 1 };
    case "SET_PAGE":     return { ...state, page: a.payload };
    case "ADD":          return { ...state, items: [a.payload, ...state.items] };
    case "UPDATE":       return { ...state, items: state.items.map(p => p.id === a.payload.id ? a.payload : p) };
    case "DELETE":       return { ...state, items: state.items.filter(p => p.id !== a.payload) };
    default:             return state;
  }
}

export function usePosts() {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    (async () => {
      try {
        dispatch({ type: "LOAD_START" });
        const data = await getPosts();
        dispatch({ type: "LOAD_SUCCESS", payload: data });
      } catch (e: any) {
        dispatch({ type: "LOAD_ERROR", payload: e?.message ?? "Error al cargar" });
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = state.query.toLowerCase();
    return state.items.filter(
      p => p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
    );
  }, [state.items, state.query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  const pageItems = useMemo(() => {
    const start = (state.page - 1) * state.pageSize;
    return filtered.slice(start, start + state.pageSize);
  }, [filtered, state.page, state.pageSize]);

  const setQuery = (q: string) => dispatch({ type: "SET_QUERY", payload: q });
  const setPage  = (p: number) => dispatch({ type: "SET_PAGE", payload: p });

  const add = async (input: NewPost) => {
    const created = await createPost(input);
    dispatch({ type: "ADD", payload: created });
  };
  const update = async (id: number, changes: Partial<Post>) => {
    const upd = await updatePost(id, changes);
    dispatch({ type: "UPDATE", payload: upd });
  };
  const remove = async (id: number) => {
    await deletePost(id);
    dispatch({ type: "DELETE", payload: id });
  };

  return { ...state, items: pageItems, totalPages, setQuery, setPage, add, update, remove };
}
