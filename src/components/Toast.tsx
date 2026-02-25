"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useRef,
  useEffect,
  type ReactNode,
} from "react";

type ToastType = "success" | "error";

type ToastItem = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastContextValue = {
  toast: (message: string, type?: ToastType) => void;
  success: (message: string) => void;
  error: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

let toastId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
    const t = timersRef.current.get(id);
    if (t) {
      clearTimeout(t);
      timersRef.current.delete(id);
    }
  }, []);

  const add = useCallback((message: string, type: ToastType = "success") => {
    const id = ++toastId;
    setItems((prev) => [...prev, { id, message, type }]);
    const t = setTimeout(() => remove(id), 4000);
    timersRef.current.set(id, t);
  }, [remove]);

  const toast = useCallback(
    (message: string, type?: ToastType) => add(message, type ?? "success"),
    [add]
  );
  const success = useCallback((message: string) => add(message, "success"), [add]);
  const error = useCallback((message: string) => add(message, "error"), [add]);

  useEffect(() => () => timersRef.current.forEach((t) => clearTimeout(t)), []);

  return (
    <ToastContext.Provider value={{ toast, success, error }}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm"
        aria-live="polite"
        role="status"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border backdrop-blur-sm ${
              item.type === "success"
                ? "bg-emerald-50 dark:bg-emerald-900/90 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-100"
                : "bg-red-50 dark:bg-red-900/90 border-red-200 dark:border-red-800 text-red-800 dark:text-red-100"
            }`}
          >
            <span
              className={`material-symbols-outlined shrink-0 ${
                item.type === "success" ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {item.type === "success" ? "check_circle" : "error"}
            </span>
            <p className="text-sm font-medium flex-1">{item.message}</p>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      toast: (message: string) => void 0,
      success: (message: string) => void 0,
      error: (message: string) => void 0,
    };
  }
  return ctx;
}
