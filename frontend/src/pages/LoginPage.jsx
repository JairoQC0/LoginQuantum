import React, { useState } from "react";
import { loginAdmin, loginConGoogle } from "../api/auth";
import styles from "../style/Login.module.css"; // CSS Module

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginAdmin(email, password);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/admin/dashboard";
    } catch (err) {
      setMensaje(err.response?.data?.message || "Error al iniciar sesión");
    }
  };

  return (
    <div className={styles["login-wrapper"]}>
      {/* Círculos decorativos */}
      <div className={`${styles.circle} ${styles.circle1}`}></div>
      <div className={`${styles.circle} ${styles.circle2}`}></div>
      <div className={`${styles.circle} ${styles.circle3}`}></div>

      <div className={styles["login-container"]}>
        <h1>Inicio de Sesión</h1>

        <form onSubmit={handleAdminLogin}>
          <div className={styles["input-group"]}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email"
              id="email"
              placeholder="ejemplo@tecsup.edu.pe"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles["input-group"]}>
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              placeholder="●●●●●●"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles["login-button"]}>
            Ingresar
          </button>
        </form>

        <button className={styles["google-button"]} onClick={loginConGoogle}>
          <img
            src="https://img.icons8.com/color/512/google-logo.png"
            alt="Google Logo"
          />
          Iniciar sesión con Google
        </button>

        {mensaje && <p className={styles["footer-text"]}>{mensaje}</p>}
      </div>
    </div>
  );
}
