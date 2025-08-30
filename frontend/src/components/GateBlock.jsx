// src/components/GateBlock.jsx
import React from "react";
import { useDrag } from "react-dnd";
import styles from "../style/AlumnoPage.module.css";

export default function GateBlock({ type }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "gate",
    item: { type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={styles["gate-block"]}
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {type}
    </div>
  );
}
