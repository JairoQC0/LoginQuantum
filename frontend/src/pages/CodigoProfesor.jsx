import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import styles from "../style/CodigoProfesor.module.css";

const API = import.meta.env.VITE_BACKEND_URL;

export default function CodigoProfesor() {
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState("");
  const [params] = useSearchParams();
  const email = params.get("email");
  const navigate = useNavigate();

  const enviarCodigo = async () => {
    try {
      const res = await axios.post(`${API}/auth/registrar-profesor`, {
        email,
        codigo,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/profesor/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className={styles["codigo-page"]}>
      <div className={`${styles.circle} ${styles.circle1}`}></div>
      <div className={`${styles.circle} ${styles.circle2}`}></div>
      <div className={`${styles.circle} ${styles.circle3}`}></div>

      <div className={styles.container}>
        <h2 className={styles.title}>Ingresa el código de autorización</h2>
        <input
          type="text"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          placeholder="Código"
          className={styles.input}
        />
        <button onClick={enviarCodigo} className={styles.boton}>
          Verificar
        </button>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
}
