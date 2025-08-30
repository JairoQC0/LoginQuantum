// src/components/DroppedGate.jsx
import React from "react";
import styles from "../style/AlumnoPage.module.css";

export default function DroppedGate({ type }) {
  return <div className={styles["dropped-gate"]}>{type}</div>;
}
