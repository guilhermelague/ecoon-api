'use strict'
const {DATABASE} = require("../Config");

const mysql = require('mysql');
       
const connection = mysql.createConnection({
    host     : DATABASE.HOST,
    port     : DATABASE.PORT,
    user     : DATABASE.USER,
    password : DATABASE.PASSWORD,
    database : DATABASE.DATA_BASE
});

connection.connect(function(err){
    if(err){
        console.log("ERRO AO SE CONECTAR AO BANCO DA DADOS: " + err);
    }else{
        console.log('CONECTADO AO BANCO DE DADOS!');
    }
});

module.exports = connection;