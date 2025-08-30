// src/components/QubitLine.jsx
import React, { useState } from "react";
import { useDrop } from "react-dnd";
import DroppedGate from "./DroppedGate";
import styles from "../style/AlumnoPage.module.css";

export default function QubitLine({ label }) {
  const [gates, setGates] = useState([]);

  const [{ isOver }, dropRef] = useDrop(() => ({
    accept: "gate",
    drop: (item) => {
      setGates((prev) => [...prev, item]);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div className={styles["qubit-line"]}>
      <span className={styles["qubit-label"]}>{label}</span>
      <div
        ref={dropRef}
        className={styles["qubit-track"]}
        style={{ backgroundColor: isOver ? "#333" : "#1a1a1a" }}
      >
        {gates.map((gate, i) => (
          <DroppedGate key={i} type={gate.type} />
        ))}
      </div>
    </div>
  );
}
