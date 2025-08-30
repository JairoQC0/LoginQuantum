// src/components/ResultsBox.jsx
import React from "react";
import styles from "../style/AlumnoPage.module.css";

export default function ResultsBox() {
  return (
    <div className={styles["results-box"]}>
      <h3>Resultados</h3>
      <p>Simulación de circuito no disponible.</p>
      <div className={styles["results-placeholder"]}>
        <span>⏳</span>
        <p>Aquí se mostrarán los resultados cuando el sistema esté activo.</p>
      </div>
    </div>
  );
}
