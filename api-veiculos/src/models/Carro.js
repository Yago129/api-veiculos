const mongoose = require("mongoose");

const schema = new mongoose.Schema({

    nome: String,

    marca: String,

    ano: Number

});

module.exports = mongoose.model(
    "Carro",
    schema
);