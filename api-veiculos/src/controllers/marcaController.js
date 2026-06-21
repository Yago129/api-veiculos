const MarcaRoupa = require("../models/MarcaRoupa");

// Criar Marca
exports.create = async (req, res) => {
    try {
        const novaMarca = await MarcaRoupa.create(req.body);
        return res.status(201).json(novaMarca);
    } catch (err) {
        return res.status(400).json({ erro: err.message });
    }
};

// Listar Todas as Marcas
exports.findAll = async (req, res) => {
    try {
        const marcas = await MarcaRoupa.find();
        return res.json(marcas);
    } catch (err) {
        return res.status(500).json({ erro: "Erro ao buscar marcas" });
    }
};

// Buscar uma única Marca por ID
exports.findOne = async (req, res) => {
    try {
        const marca = await MarcaRoupa.findById(req.params.id);
        if (!marca) return res.status(404).json({ erro: "Marca não encontrada" });
        return res.json(marca);
    } catch (err) {
        return res.status(400).json({ erro: "ID inválido" });
    }
};

// Atualizar Marca
exports.update = async (req, res) => {
    try {
        const marcaAtualizada = await MarcaRoupa.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!marcaAtualizada) return res.status(404).json({ erro: "Marca não encontrada" });
        return res.json({ mensagem: "Marca atualizada com sucesso!", marca: marcaAtualizada });
    } catch (err) {
        return res.status(400).json({ erro: err.message });
    }
};

// Remover Marca
exports.delete = async (req, res) => {
    try {
        const marcaDeletada = await MarcaRoupa.findByIdAndDelete(req.params.id);
        if (!marcaDeletada) return res.status(404).json({ erro: "Marca não encontrada" });
        return res.json({ mensagem: "Marca removida com sucesso!" });
    } catch (err) {
        return res.status(400).json({ erro: "ID inválido" });
    }
};