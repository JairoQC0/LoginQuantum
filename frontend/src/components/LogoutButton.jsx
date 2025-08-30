import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <button
      onClick={cerrarSesion}
      style={{
        backgroundColor: "#e74c3c",
        color: "#fff",
        padding: "8px 16px",
        border: "none",
        borderRadius: "5px",
        marginTop: "20px",
        cursor: "pointer",
      }}
    >
      Cerrar Sesión
    </button>
  );
}
