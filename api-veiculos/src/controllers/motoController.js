const Moto = require("../models/Moto");

// Criar Moto
exports.create = async (req, res) => {
    try {
        const novaMoto = await Moto.create(req.body);
        return res.status(201).json(novaMoto);
    } catch (err) {
        return res.status(400).json({ erro: err.message });
    }
};

// Listar Todas as Motos
exports.findAll = async (req, res) => {
    try {
        const motos = await Moto.find();
        return res.json(motos);
    } catch (err) {
        return res.status(500).json({ erro: "Erro ao buscar motos" });
    }
};

// Buscar uma única Moto por ID
exports.findOne = async (req, res) => {
    try {
        const moto = await Moto.findById(req.params.id);
        if (!moto) return res.status(404).json({ erro: "Moto não encontrada" });
        return res.json(moto);
    } catch (err) {
        return res.status(400).json({ erro: "ID inválido" });
    }
};

// Atualizar Moto
exports.update = async (req, res) => {
    try {
        const motoAtualizada = await Moto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!motoAtualizada) return res.status(404).json({ erro: "Moto não encontrada" });
        return res.json({ mensagem: "Moto atualizada com sucesso!", moto: motoAtualizada });
    } catch (err) {
        return res.status(400).json({ erro: err.message });
    }
};

// Remover Moto
exports.delete = async (req, res) => {
    try {
        const motoDeletada = await Moto.findByIdAndDelete(req.params.id);
        if (!motoDeletada) return res.status(404).json({ erro: "Moto não encontrada" });
        return res.json({ messaging: "Moto removida com sucesso!" });
    } catch (err) {
        return res.status(400).json({ erro: "ID inválido" });
    }
};