# Silo Random Chat

Projeto simples para usar no **Oracle** e no **StreamElements**.

## O que faz

Sorteia um personagem da série **Silo** em texto puro.

Exemplo de resposta:

```text
Você é: Juliette Nichols — Engenheira brilhante e obstinada, criada nos níveis inferiores do Silo e peça central da história.
```

## Rotas

- `/`
- `/silo`
- `/personagem`
- `/silo-personagem`

Todas fazem a mesma coisa.

---

## Como rodar no Oracle manualmente

Dentro da VM Ubuntu:

```bash
sudo apt update
sudo apt install -y nodejs npm unzip
unzip silo-random-chat.zip
cd silo-random-chat
npm install
node server.js
```

Se quiser deixar rodando em segundo plano, pode usar `screen`, `tmux` ou `pm2`.

---

## Comando para StreamElements

Se o seu endereço for, por exemplo:

```text
http://SEU-IP-OU-DOMINIO/silo
```

Use este comando no StreamElements:

```text
!silo $(user) - $(customapi http://SEU-IP-OU-DOMINIO/silo)
```

Se preferir sem mencionar a pessoa:

```text
!silo $(customapi http://SEU-IP-OU-DOMINIO/silo)
```

---

## Observação

A lista foi montada para cobrir personagens ligados à história até **temporada 2 episódio 5**.
