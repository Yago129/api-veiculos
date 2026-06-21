const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// [CREATE] Registrar Novo Usuário
exports.create = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({ erro: "Todos os campos são obrigatórios" });
        }

        const existe = await User.findOne({ where: { email } });
        if (existe) {
            return res.status(400).json({
                erro: "Email já cadastrado"
            });
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        const user = await User.create({
            nome,
            email,
            senha: senhaHash
        });

        // Proteção OWASP: Remove a senha do objeto de retorno no JSON
        const userResponse = user.toJSON();
        delete userResponse.senha;

        res.status(201).json(userResponse);

    } catch (err) {
        res.status(500).json({ erro: "Erro interno ao criar usuário" });
    }
};

// [LOGIN] Autenticação e Geração do Token JWT (Requisito Obrigatório)
exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ erro: "Email e senha são obrigatórios" });
        }

        // Buscar o usuário pelo e-mail
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ erro: "Credenciais inválidas" });
        }

        // Comparar a senha digitada com o hash do banco
        const senhaValida = await bcrypt.compare(senha, user.senha);
        if (!senhaValida) {
            return res.status(401).json({ erro: "Credenciais inválidas" });
        }

        // Gerar Token JWT válido por 1 dia
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET || "chave_secreta_padrao",
            { expiresIn: "1d" }
        );

        res.json({
            token,
            user: {
                id: user.id,
                nome: user.nome,
                email: user.email
            }
        });

    } catch (err) {
        res.status(500).json({ erro: "Erro interno ao realizar login" });
    }
};

// [READ ALL] Listar todos os usuários
exports.findAll = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ["id", "nome", "email"]
        });
        res.json(users);
    } catch (err) {
        res.status(500).json({ erro: "Erro ao buscar usuários" });
    }
};

// [READ ONE] Buscar usuário por ID
exports.findOne = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: ["id", "nome", "email"]
        });
        
        if (!user) {
            return res.status(404).json({ erro: "Usuário não encontrado" });
        }
        
        res.json(user);
    } catch (err) {
        res.status(500).json({ erro: "Erro ao buscar usuário" });
    }
};

// [UPDATE] Atualizar Usuário
exports.update = async (req, res) => {
    try {
        const { nome, email } = req.body;

        await User.update(
            { nome, email },
            {
                where: {
                    id: req.params.id
                }
            }
        );

        res.json({
            mensagem: "Atualizado!"
        });
    } catch (err) {
        res.status(500).json({ erro: "Erro ao atualizar usuário" });
    }
};

// [DELETE] Remover Usuário
exports.delete = async (req, res) => {
    try {
        await User.destroy({
            where: {
                id: req.params.id
            }
        });

        res.json({
            mensagem: "Removido!"
        });
    } catch (err) {
        res.status(500).json({ erro: "Erro ao remover usuário" });
    }
};