const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const router = express.Router();
const User = require("../models/User");
require("../config/googleStrategy");

// Iniciar login con Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Callback de Google
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  async (req, res) => {
    const user = req.user;

    if (user.nuevo) {
      return res.redirect(
        `http://localhost:5173/seleccion-rol?email=${user.email}`
      );
    }

    // Usuario ya registrado → generar token
    const jwt = require("jsonwebtoken");
    const token = jwt.sign(
      { id: user.id, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Redirección correcta según el rol
    let rutaPorRol = "";
    if (user.rol === "admin") rutaPorRol = "admin";
    else if (user.rol === "profesor") rutaPorRol = "profesor";
    else rutaPorRol = "alumno";

    // 👇 Redirige correctamente
    res.redirect(
      `http://localhost:5173/${rutaPorRol}/dashboard?token=${token}`
    );
  }
);

router.post("/registrar-alumno", async (req, res) => {
  const { email } = req.body;

  try {
    const existe = await User.findOne({ where: { email } });
    if (existe) return res.status(400).json({ message: "Ya registrado" });

    const nuevo = await User.create({
      email,
      rol: "alumno",
      creadoPorGoogle: true,
    });

    // ✅ Generar token
    const token = jwt.sign(
      { id: nuevo.id, rol: nuevo.rol },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(201).json({ message: "Alumno registrado con éxito", token });
  } catch (err) {
    res.status(500).json({ message: "Error al registrar alumno" });
  }
});
router.post("/registrar-profesor", async (req, res) => {
  const { email, codigo } = req.body;

  if (codigo !== "123456") {
    return res.status(401).json({ message: "Código incorrecto" });
  }

  try {
    const existe = await User.findOne({ where: { email } });
    if (existe) return res.status(400).json({ message: "Ya registrado" });

    const nuevo = await User.create({
      email,
      rol: "profesor",
      esProfesorAutenticado: true,
      creadoPorGoogle: true,
    });

    // ✅ Generar token
    const token = jwt.sign(
      { id: nuevo.id, rol: nuevo.rol },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(201).json({ message: "Profesor registrado con éxito", token });
  } catch (err) {
    res.status(500).json({ message: "Error al registrar profesor" });
  }
});

module.exports = router;
