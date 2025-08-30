const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("./config/database");
const passport = require("passport");
const authRoutes = require("./routes/authRoutes");
const { loginAdmin } = require("./controllers/authController");
const dashboardRoutes = require("./routes/dashboardRoutes");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(passport.initialize());
app.use("/dashboard", dashboardRoutes);
app.post("/api/login-admin", loginAdmin);
app.use("/auth", authRoutes);
app.get("/", (req, res) => res.send("API funcionando 🚀"));
async function crearAdmin() {
  try {
    const adminExistente = await User.findOne({
      where: { email: "admin@admin.com" },
    });

    if (!adminExistente) {
      const hashedPassword = await bcrypt.hash("123456", 10); // Contraseña por defecto

      await User.create({
        email: "admin@admin.com",
        password: hashedPassword,
        rol: "admin",
        creadoPorGoogle: false,
      });

      console.log("✅ Admin creado con éxito: admin@admin.com / 123456");
    } else {
      console.log("ℹ️ Admin ya existe");
    }
  } catch (error) {
    console.error("❌ Error al crear admin:", error.message);
  }
}

crearAdmin();
// Sincronizar DB
sequelize
  .sync({ force: false })
  .then(() => console.log("Base de datos sincronizada"))
  .catch((error) => console.error("Error sincronizando la BD:", error));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
