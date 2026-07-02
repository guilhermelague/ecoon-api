'use strict';
const Usuario = require("../Models/Usuario");

//=========================================================================================================
// Busca todos os usuarios existentes - admin
//=========================================================================================================
exports.verTodosUsuarios = async(req, res, next) => {
    try{
        var usuarios = await Usuario.getAll();
        res.status(200).send(usuarios);
    }catch(e){
        res.status(500).send([{
            "erro": "Erro ao buscar usuarios"
        }]);
    }
}

//=========================================================================================================
// Busca um determinado usuario - admin ou user
//=========================================================================================================
exports.verUsuario = async(req, res, next) => {
    try{
        var usuario = await Usuario.getById(req.body)
        res.status(200).send(usuario);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao buscar usuario"
        });
    }
}

//=========================================================================================================
//  Verifica se já existe um usuario com o cpf enviado
//=========================================================================================================
exports.verificarCPFUsuario = async(req, res, next) => {
    try{
        var usuario = await Usuario.getUsuarioByCPF(req.body)
        res.status(200).send(usuario);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao buscar usuario"
        });
    }
}

//=========================================================================================================
//  Busca um usuario para fazer login
//=========================================================================================================
exports.getUsuario = async(req, res, next) => {
    try{
        var usuario = await Usuario.login(req.body)
        res.status(200).send(usuario);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao buscar usuario para login"
        });
    }
}

//=========================================================================================================
//  Cadastrar novo usuario       
//=========================================================================================================
exports.cadastraUsuario = async(req, res, next) => {
    try{
        var results = await Usuario.cadastrar(req.body);
        res.status(200).send(results);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao cadastrar usuario"
        });
    }
}

//=========================================================================================================
//  Editar informação do usuario
//=========================================================================================================
exports.atualizaUsuario = async(req, res, next) => {
    try{
        var results = await Usuario.update(req.body);
        res.status(200).send(results);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao atualizar usuario"
        });
    }
}

//=========================================================================================================
//  Bloquear usuario
//=========================================================================================================
exports.bloquearUsuario = async(req, res, next) => {
    try{
        var results = await Usuario.bloquearById(req.body);
        res.status(200).send(results);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao bloquear/desbloquear usuario"
        });
    }
}