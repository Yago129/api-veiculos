const mongoose = require("mongoose");

const schema = new mongoose.Schema({

    nome: String,

    pais: String

});

module.exports = mongoose.model(
    "MarcaRoupa",
    schema
);