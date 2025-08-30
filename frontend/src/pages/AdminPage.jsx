import styles from "../style/AdminPage.module.css";
import LogoutButton from "../components/LogoutButton";

export default function AdminPage() {
  const profesores = [
    { nombre: "Ana Mendoza", correo: "ana.mendoza@tecsup.edu.pe" },
    { nombre: "Luis Torres", correo: "luis.torres@tecsup.edu.pe" },
    { nombre: "Rocío Salazar", correo: "rocio.salazar@tecsup.edu.pe" },
    { nombre: "Carlos Vega", correo: "carlos.vega@tecsup.edu.pe" },
  ];

  return (
    <div className={styles["admin-page"]}>
      {/* Círculos decorativos */}
      <div className={styles.circle + " " + styles.circleA}></div>
      <div className={styles.circle + " " + styles.circleB}></div>

      <div className={styles.container}>
        <h1 className={styles.title}>Panel de Administrador</h1>
        <h2 className={styles.subtitle}>Profesores Registrados</h2>

        <div className={styles.cardList}>
          {profesores.map((prof, index) => (
            <div key={index} className={styles.card}>
              <h3>{prof.nombre}</h3>
              <p>{prof.correo}</p>
            </div>
          ))}
        </div>

        <div className={styles.logoutWrapper}>
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
