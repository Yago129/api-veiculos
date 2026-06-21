const request = require("supertest");
const app = require("../src/app");
const sequelize = require("../src/config/database");

// Antes de rodar os testes, garante que o banco de dados SQL está sincronizado
beforeAll(async () => {
    await sequelize.sync({ force: true }); // Reseta o banco de testes para não dar conflito de email duplicado
});

// Após fechar todos os testes, encerra a conexão com o banco para o Jest não ficar travado
afterAll(async () => {
    await sequelize.close();
});

describe("Contexto SQL e Segurança - Usuários & Autenticação", () => {
    let token = "";

    // Teste 1: Cadastro de Usuário com Sucesso
    it("Deve registrar um novo usuário com sucesso no MySQL", async () => {
        const res = await request(app)
            .post("/users/register")
            .send({
                nome: "Yago Teste",
                email: "yago.teste@email.com",
                senha: "senhaSegura123"
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body).toHaveProperty("email", "yago.teste@email.com");
        expect(res.body).not.toHaveProperty("senha"); // Garante que a senha não foi vazada no JSON (OWASP)
    });

    // Teste 2: Bloqueio de e-mail duplicado
    it("Não deve permitir o cadastro de e-mails duplicados", async () => {
        const res = await request(app)
            .post("/users/register")
            .send({
                nome: "Yago Clone",
                email: "yago.teste@email.com",
                senha: "outraSenha123"
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty("erro", "Email já cadastrado");
    });

    // Teste 3: Login com Sucesso gerando JWT
    it("Deve realizar login com sucesso e retornar o Token JWT", async () => {
        const res = await request(app)
            .post("/users/login")
            .send({
                email: "yago.teste@email.com",
                senha: "senhaSegura123"
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty("token");
        
        // Guarda o token gerado para testar as rotas protegidas nos próximos passos
        token = res.body.token;
    });

    // Teste 4: Proteção de Rotas (OWASP Top 10)
    it("Deve barrar o acesso à rota de carros se o token não for enviado", async () => {
        const res = await request(app).get("/carros");
        
        expect(res.statusCode).toEqual(401); // Unauthorized
        expect(res.body).toHaveProperty("error", "Token não fornecido.");
    });
});