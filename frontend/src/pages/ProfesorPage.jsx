import styles from "../style/ProfesorPage.module.css";
import LogoutButton from "../components/LogoutButton"; // Asegúrate de tener este componente

export default function ProfesorPage() {
  return (
    <div className={styles["profesor-page"]}>
      {/* Círculos decorativos */}
      <div className={`${styles.circle} ${styles["circle-a"]}`}></div>
      <div className={`${styles.circle} ${styles["circle-b"]}`}></div>
      <div className={`${styles.circle} ${styles["circle-c"]}`}></div>

      {/* Layout principal */}
      <div className={styles["main-layout"]}>
        {/* Barra lateral */}
        <aside className={styles.sidebar}>
          <h2 className={styles.logo}>QuantumTec</h2>
          <nav>
            <ul>
              <li>📊 Dashboard</li>
              <li>📚 Cursos</li>
              <li>👤 Perfil</li>
              <li>
                <LogoutButton />
              </li>
            </ul>
          </nav>
        </aside>

        {/* Contenido principal */}
        <main className={styles.content}>
          <h1 className={styles["titulo-seccion"]}>Mis Cursos</h1>
          <div className={styles["card-grid"]}>
            {[
              "Quantum Cibersecurity",
              "Quantum Software Development",
              "Quantum Data Science",
              "Quantum Machine Learning",
            ].map((curso, i) => (
              <div key={i} className={styles["curso-card"]}>
                <h3>{curso}</h3>
                <p>Sección 2025-A</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
