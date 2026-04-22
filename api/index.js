const express = require("express"); // Cria uma conexão;
const cors = require ("cors"); // Permite o projeto ser acessado;
const bodyParser = require("body-parser"); // Permite pegar os dados;

const app = express(); // Atribui uma variável;
const Port = 5001; // Define a porta;

app.get("/teste", (req,res) => {
    res.send("Seja Bem-vindo ao Teste")
})

app.get("/login", (req,res) => {
    res.send("Seja Bem-vindo ao Login")
}) // rota login

app.get("/produto",(req,res) => {
    res.send("Seja Bem-vindo ao Produto")
}) // rota produto

app.get("/perfil", (req,res) => {
    res.send("Seja Bem-vindo ao Perfil")
}) // rota perfil

// ROTA PRODUTO- CREATE



app.listen(Port,() => {
    console.log(`Servidor Rodando na Porta, ${Port}`)
}) // Para mostrar no terminal a mensagem;