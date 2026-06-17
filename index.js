const express = require('express');
const cors = require('cors');

const app = express();

app.get('/', (req, res) => {
  res.send('Servidor Rodando :)');
});

app.get('/api/mensagem', (req, res) => {
  res.json({
    mensagem: 'API funcionando!',
  });
});

app.linten(3000, () => {
  console.log('Servidor rodando');
});
