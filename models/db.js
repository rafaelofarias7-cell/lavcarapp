const { Sequelize } = require("sequelize");


const sequelize = new Sequelize(
    "cadastro", 
    "root", 
    "senai",
    {host:"localhost",
         dialect:"mysql"  });

sequelize.authenticate().then((function(){
    console.log("conectado ao banco");
})).catch(function(erro){
     console.log(`Erro  ao conectar no banco ${erro} ` );
});

module.exports={
    Sequelize: Sequelize,
    sequelize: sequelize

}