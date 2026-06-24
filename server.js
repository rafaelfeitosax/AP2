const express = require('express');

const app = express();
const PORT = 3000;

// Permite receber JSON
app.use(express.json());

// Servir arquivos da pasta public
app.use(express.static('public'));

// Tabela de contagem em memória
const contagem = {};

// Recebe os valores enviados pelo frontend
app.post('/contar', (req, res) => {
    const valor = req.body.valor;

    if (!valor) {
        return res.status(400).json({
            erro: 'Valor não informado'
        });
    }

    if (contagem[valor]) {
        contagem[valor]++;
    } else {
        contagem[valor] = 1;
    }

    res.json({
        valor: valor,
        quantidade: contagem[valor]
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});