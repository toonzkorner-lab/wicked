"use client";
import { createContext, useContext, useState, useCallback } from "react";

type ToastType = "success" | "error" | "info";
interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

const ToastContext = createContext<{ showToast: (message: string, type?: ToastType) => void }>({
  showToast: () => {},
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          zIndex: 10000,
          pointerEvents: "none",
        }}
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              padding: "1rem 1.5rem",
              borderRadius: "8px",
              color: "#fff",
              fontWeight: 600,
              fontSize: "0.95rem",
              pointerEvents: "auto",
              animation: "slideIn 0.3s ease",
              backdropFilter: "blur(10px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
              border: "1px solid",
              borderColor:
                toast.type === "success"
                  ? "var(--green-primary)"
                  : toast.type === "error"
                  ? "#f44336"
                  : "var(--gold-primary)",
              background:
                toast.type === "success"
                  ? "rgba(0,200,83,0.15)"
                  : toast.type === "error"
                  ? "rgba(244,67,54,0.15)"
                  : "rgba(212,175,55,0.15)",
            }}
          >
            {toast.type === "success" ? "✓ " : toast.type === "error" ? "✗ " : "ℹ "}
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
