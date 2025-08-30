const express = require("express");
const router = express.Router();
const verificarToken = require("../middlewares/authMiddleware");

router.get("/admin", verificarToken, (req, res) => {
  if (req.usuario.rol !== "admin") {
    return res.status(403).json({ message: "Acceso denegado" });
  }
  res.json({ message: "Bienvenido al panel de administrador" });
});

router.get("/profesor", verificarToken, (req, res) => {
  if (req.usuario.rol !== "profesor") {
    return res.status(403).json({ message: "Acceso denegado" });
  }
  res.json({ message: "Bienvenido al panel de profesor" });
});

router.get("/alumno", verificarToken, (req, res) => {
  if (req.usuario.rol !== "alumno") {
    return res.status(403).json({ message: "Acceso denegado" });
  }
  res.json({ message: "Bienvenido al panel de alumno" });
});

module.exports = router;
