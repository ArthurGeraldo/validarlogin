const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const usuarioCorreto = "ashen";
const senhaCorreta = "123";

app.post("/login", (req, res) => {
    const { user, pass } = req.body;
    if(user === usuarioCorreto && pass === senhaCorreta){

        res.json({
            success: true
        });
    }
    else {
        res.json({
            success: false
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});