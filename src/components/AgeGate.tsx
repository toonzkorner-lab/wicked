"use client";

import { useState, useEffect } from "react";

export default function AgeGate() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isVerified = localStorage.getItem("ageVerified");
    if (isVerified !== "true") {
      setIsVisible(true);
      document.body.style.overflow = "hidden";
    }
  }, []);

  const handleYes = () => {
    localStorage.setItem("ageVerified", "true");
    setIsVisible(false);
    document.body.style.overflow = "auto";
  };

  const handleNo = () => {
    window.location.href = "https://google.com";
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "rgba(0,0,0,0.9)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "#111",
          border: "1px solid #333",
          borderRadius: "12px",
          padding: "2.5rem",
          maxWidth: "450px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5)",
        }}
      >
        <img
          src="/logo1.png"
          alt="Wicked Smokes Logo"
          style={{ width: "120px", height: "auto", margin: "0 auto 1.5rem" }}
        />
        <h2
          style={{
            color: "#fff",
            fontSize: "1.75rem",
            marginBottom: "1rem",
            fontFamily: "var(--font-brand), sans-serif",
          }}
        >
          Are you 21 or older?
        </h2>
        <p style={{ color: "#aaa", marginBottom: "2rem", fontSize: "1rem" }}>
          You must be at least 21 years of age to view and purchase products on
          this site.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <button
            onClick={handleYes}
            style={{
              background: "linear-gradient(to right, #22c55e, #eab308)",
              color: "#000",
              border: "none",
              padding: "0.875rem 1.5rem",
              borderRadius: "8px",
              fontSize: "1.1rem",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Yes, I am 21+
          </button>
          <button
            onClick={handleNo}
            style={{
              background: "#333",
              color: "#f87171",
              border: "1px solid #ef4444",
              padding: "0.875rem 1.5rem",
              borderRadius: "8px",
              fontSize: "1.1rem",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            No, leave
          </button>
        </div>
      </div>
    </div>
  );
}
