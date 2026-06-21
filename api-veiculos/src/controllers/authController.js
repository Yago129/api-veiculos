const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {

    const { email, senha } = req.body;

    const user = await User.findOne({
        where: { email }
    });

    if (!user) {
        return res.status(401).json({
            erro: "Usuário não encontrado"
        });
    }

    const senhaValida = await bcrypt.compare(
        senha,
        user.senha
    );

    if (!senhaValida) {

        return res.status(401).json({
            erro: "Senha inválida"
        });

    }

    const token = jwt.sign(
        {
            id: user.id,
            email: user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    res.json({
        token
    });

};