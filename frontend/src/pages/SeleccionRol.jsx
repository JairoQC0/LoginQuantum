import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import styles from "../style/SeleccionRol.module.css";

const API = import.meta.env.VITE_BACKEND_URL;

export default function SeleccionRol() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const email = params.get("email");

  const registrarAlumno = async () => {
    try {
      const res = await axios.post(`${API}/auth/registrar-alumno`, { email });
      localStorage.setItem("token", res.data.token);
      navigate("/alumno/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const irACodigoProfesor = () => {
    navigate(`/codigo-profesor?email=${email}`);
  };

  return (
    <div className={styles["rol-page"]}>
      {/* Círculos decorativos */}
      <div className={`${styles.circle} ${styles.circle1}`}></div>
      <div className={`${styles.circle} ${styles.circle2}`}></div>
      <div className={`${styles.circle} ${styles.circle3}`}></div>

      <div className={styles.container}>
        <h2 className={styles.title}>¿Eres Alumno o Profesor?</h2>
        <button className={styles.botonAlumno} onClick={registrarAlumno}>
          🎓 Soy Alumno
        </button>
        <button className={styles.botonProfesor} onClick={irACodigoProfesor}>
          🧑‍🏫 Soy Profesor
        </button>
      </div>
    </div>
  );
}
