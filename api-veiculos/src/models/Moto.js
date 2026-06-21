const mongoose = require("mongoose");

const MotoSchema = new mongoose.Schema({
    modelo: {
        type: String,
        required: [true, "O modelo da moto é obrigatório"]
    },
    marca: {
        type: String,
        required: [true, "A marca da moto é obrigatória"]
    },
    ano: {
        type: Number,
        required: [true, "O ano da moto é obrigatório"]
    },
    cilindradas: {
        type: Number,
        required: [true, "As cilindradas são obrigatórias"]
    },
    placa: {
        type: String,
        required: [true, "A placa é obrigatória"],
        unique: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Moto", MotoSchema);