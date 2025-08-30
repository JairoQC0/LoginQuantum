// src/components/QuantumCanvas.jsx
import React from "react";
import QubitLine from "./QubitLine";
import styles from "../style/AlumnoPage.module.css";

export default function QuantumCanvas() {
  return (
    <div className={styles["quantum-canvas"]}>
      {["Q0", "Q1", "Q2", "Q3"].map((q, i) => (
        <QubitLine key={i} label={q} />
      ))}
    </div>
  );
}
