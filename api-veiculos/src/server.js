require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");
require("./config/mongo");

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log("✅ MySQL conectado!");

    await sequelize.sync();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor iniciado na porta ${PORT}`);
    });
  } catch (err) {
    console.log("⏳ MySQL ainda não está disponível. Tentando novamente em 5 segundos...");
    setTimeout(start, 5000);
  }
}

start();