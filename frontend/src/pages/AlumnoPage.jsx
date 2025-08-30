import React from "react";
import styles from "../style/AlumnoPage.module.css";
import GatePalette from "../components/GatePalette";
import QuantumCanvas from "../components/QuantumCanvas";
import ResultsBox from "../components/ResultsBox";
import LogoutButton from "../components/LogoutButton"; // ✅ nuevo

export default function AlumnoPage() {
  return (
    <div className={styles["alumno-page"]}>
      {/* Círculos decorativos (varían colores/posición) */}
      <div className={`${styles.circle} ${styles["circle-a"]}`}></div>
      <div className={`${styles.circle} ${styles["circle-b"]}`}></div>
      <div className={`${styles.circle} ${styles["circle-c"]}`}></div>

      <div className={styles["main-layout"]}>
        {/* Paleta de compuertas */}
        <aside className={styles.palette}>
          <GatePalette />
        </aside>

        {/* Lienzo cuántico */}
        <section className={styles.canvas}>
          <QuantumCanvas />
        </section>

        {/* Resultados + botón cerrar sesión */}
        <aside className={styles.results}>
          <ResultsBox />
          <div style={{ marginTop: "20px" }}>
            <LogoutButton />
          </div>
        </aside>
      </div>
    </div>
  );
}
