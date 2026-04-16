
require('dotenv').config();
const express = require("express");


const app = express();
const port = process.env.PORT || 8081;
const bodyParser = require("body-parser");
const Produto = require("./models/Produtos");

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());





app.get("/", function(req, res){
    Produto.findAll().then(function(produtos){
        res.send({produtos: produtos})
    }).catch(function(erro){res.send("Erro ao buscar os dados" + erro)});
});

app.get("/:nome", function(req, res){
    Produto.findAll({where: {"nome": req.params.nome}}).then(function(produtos){
        res.send({produtos: produtos});
     
    }).catch(function(erro){res.send("Erro ao buscar os dados" + erro)});
});



app.post("/produto", function(req, res){
    Produto.create({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao,
    }).then(function(){
        res.send("Produto produto com sucesso");
    });
});


app.put("/produto/:id", function(req, res){
    Produto.update({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao},
        {where: {"id": req.params.id,} 
       }
).then(function(){
    res.send("Sucesso ao atualizar produto")
}).catch(function(erro){
    res.send("Erro ao atualizar produto" + erro)
})
});

app.delete("/produto/:id", function(req, res){
   Produto.destroy({
    where: { id: req.params.id }
}).then(function(){
    res.send("Sucesso ao atualizar produto")
}).catch(function(erro){
    res.send("Erro ao atualizar produto" + erro)
})
});


app.listen(port,"0.0.0.0", function(){
    console.log(`Servidor disponivel na porta ${port}`);
});




