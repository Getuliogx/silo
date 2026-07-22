const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

function carregarLista() {
  const arquivo = path.join(__dirname, 'silo.txt');

  if (!fs.existsSync(arquivo)) {
    console.error('Arquivo silo.txt não encontrado.');
    return [];
  }

  return fs
    .readFileSync(arquivo, 'utf8')
    .split(/\r?\n/)
    .map(linha => linha.trim())
    .filter(linha => linha && !linha.startsWith('#'));
}

function sortearSilo() {
  const lista = carregarLista();

  if (!lista.length) {
    return 'A lista de Silo está vazia ou o arquivo silo.txt não foi encontrado.';
  }

  const linha = lista[Math.floor(Math.random() * lista.length)];
  const partes = linha.split('|');

  const nome = (partes[0] || '').trim();
  const descricao = partes.slice(1).join('|').trim();

  if (!nome) {
    return 'Erro: personagem sem nome na lista.';
  }

  if (descricao) {
    return `Você é: ${nome} — ${descricao}`;
  }

  return `Você é: ${nome}`;
}

function responder(req, res) {
  res.set('Cache-Control', 'no-store');
  res.type('text/plain; charset=utf-8').send(sortearSilo());
}

app.get('/', responder);
app.get('/silo', responder);
app.get('/personagem', responder);
app.get('/silo-personagem', responder);

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor Silo online na porta ${PORT}`);
});
