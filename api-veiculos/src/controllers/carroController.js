const Carro = require("../models/Carro");

// Criar Carro
exports.create = async (req, res) => {
    try {
        const novoCarro = await Carro.create(req.body);
        return res.status(201).json(novoCarro);
    } catch (err) {
        return res.status(400).json({ erro: err.message });
    }
};

// Listar Todos os Carros
exports.findAll = async (req, res) => {
    try {
        const carros = await Carro.find();
        return res.json(carros);
    } catch (err) {
        return res.status(500).json({ erro: "Erro ao buscar carros" });
    }
};

// Buscar um único Carro por ID
exports.findOne = async (req, res) => {
    try {
        const carro = await Carro.findById(req.params.id);
        if (!carro) return res.status(404).json({ erro: "Carro não encontrado" });
        return res.json(carro);
    } catch (err) {
        return res.status(400).json({ erro: "ID inválido" });
    }
};

// Atualizar Carro
exports.update = async (req, res) => {
    try {
        const carroAtualizado = await Carro.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!carroAtualizado) return res.status(404).json({ erro: "Carro não encontrado" });
        return res.json({ mensagem: "Carro atualizado com sucesso!", carro: carroAtualizado });
    } catch (err) {
        return res.status(400).json({ erro: err.message });
    }
};

// Remover Carro
exports.delete = async (req, res) => {
    try {
        const carroDeletado = await Carro.findByIdAndDelete(req.params.id);
        if (!carroDeletado) return res.status(404).json({ erro: "Carro não encontrado" });
        return res.json({ mensagem: "Carro removido com sucesso!" });
    } catch (err) {
        return res.status(400).json({ erro: "ID inválido" });
    }
};