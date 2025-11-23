const express = require('express');
const app = express();
app.use(express.json());

let ultimoDado = null;

// POST /api/registro
app.post('/api/registro', (req, res) => {
  const { temperatura, ar } = req.body;

  if (temperatura === undefined || ar === undefined) {
    return res.status(400).json({ erro: "JSON deve conter temperatura e ar" });
  }

  ultimoDado = { temperatura, ar };

  res.status(201).json({
    mensagem: "Dado registrado com sucesso",
    recebido: ultimoDado
  });
});

// GET /api/ultimo
app.get('/api/ultimo', (req, res) => {
  if (!ultimoDado) {
    return res.status(404).json({ mensagem: "Nenhum dado registrado ainda" });
  }
  res.json(ultimoDado);
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
