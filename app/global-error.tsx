"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          display: "flex",
          minHeight: "100dvh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "2rem",
          backgroundColor: "#0e0e0e",
          color: "#e7e5e5",
          fontFamily: "system-ui, sans-serif",
          padding: "0 1.5rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            height: "5rem",
            width: "5rem",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "9999px",
            backgroundColor: "rgba(237, 127, 100, 0.1)",
          }}
        >
          <AlertCircle style={{ height: "2.5rem", width: "2.5rem", color: "#ed7f64" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.875rem", fontWeight: 700 }}>Something went wrong</h2>
          <p
            style={{
              margin: 0,
              maxWidth: "20rem",
              fontSize: "0.875rem",
              lineHeight: 1.6,
              color: "#acabaa",
            }}
          >
            We encountered a critical error while loading Ambia.
          </p>
        </div>

        <button
          type="button"
          onClick={() => retry()}
          style={{
            display: "flex",
            cursor: "pointer",
            alignItems: "center",
            gap: "0.5rem",
            border: "none",
            borderRadius: "0.75rem",
            backgroundColor: "#e3c28e",
            color: "#0e0e0e",
            padding: "1rem 2rem",
            fontWeight: 700,
          }}
        >
          <RefreshCw style={{ height: "1rem", width: "1rem" }} />
          Try Again
        </button>
      </body>
    </html>
  );
}
