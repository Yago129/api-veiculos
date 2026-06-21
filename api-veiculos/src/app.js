const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

// Importando o Middleware de Proteção JWT (Requisito de Segurança OWASP)
const authMiddleware = require("./middleware/auth");

// Importando todas as Rotas do Projeto
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const carroRoutes = require("./routes/carroRoutes");
const motoRoutes = require("./routes/motoRoutes");
const marcaRoutes = require("./routes/marcaRoutes");

const app = express();

// Middlewares Globais de Segurança e Configuração
app.use(express.json());
app.use(cors());
app.use(helmet());

// Proteção contra ataques de Força Bruta / DoS (OWASP Top 10)
app.use(rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100 // Limite de 100 requisições por IP
}));

// 1. Rotas Públicas de Autenticação e Usuários
app.use(authRoutes);
app.use("/users", userRoutes);

// 2. Rotas Protegidas por JWT (Carro, Moto e Marca de Roupa)
// O authMiddleware garante que apenas requisições com Token válido acessem esses CRUDs
app.use("/carros", authMiddleware, carroRoutes);
app.use("/motos", authMiddleware, motoRoutes);
app.use("/marcas", authMiddleware, marcaRoutes);

// Rota Base de Teste
app.get("/", (req, res) => {
    res.json({
        mensagem: "API funcionando!"
    });
});

module.exports = app;