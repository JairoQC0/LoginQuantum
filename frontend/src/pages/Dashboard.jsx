import React, { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_BACKEND_URL;

export default function Dashboard({ tipo }) {
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API}/dashboard/${tipo}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMensaje(res.data.message);
      } catch (err) {
        console.error(err);
        setMensaje("Acceso denegado");
      }
    };

    obtenerDatos();
  }, [tipo]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard {tipo}</h2>
      <p>{mensaje}</p>
    </div>
  );
}
