const { Sequelize } = require("sequelize");
const mysql2 = require("mysql2");

const sequelize = new Sequelize(
process.env.MYSQLDATABASE,
process.env.MYSQLUSER,
process.env.MYSQLPASSWORD,
{
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    dialect: "mysql",
    dialectModule: mysql2,
    looging:false,
    pool: {max:5, min:0, idle: 30000, acquire: 10000}
}

);






(async ()=>{
    try{
            await sequelize.authenticate();
            console.log("Banco de Dados conectado com sucesso");

}catch(erro){
    console.log("Erro ao conectar ao banco"+ erro);
}});






module.exports={
    Sequelize, sequelize
};