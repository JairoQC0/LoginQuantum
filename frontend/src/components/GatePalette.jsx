// src/components/GatePalette.jsx
import React from "react";
import GateBlock from "./GateBlock";
import styles from "../style/AlumnoPage.module.css";

export default function GatePalette() {
  const gates = ["H", "X", "Y", "Z", "S", "⟷"];

  return (
    <div className={styles["gate-palette"]}>
      <h3>Compuertas</h3>
      <div className={styles["palette-list"]}>
        {gates.map((gate, idx) => (
          <GateBlock key={idx} type={gate} />
        ))}
      </div>
    </div>
  );
}
