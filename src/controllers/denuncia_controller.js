'use strict';
const connection = require("../data_base");
const Denuncia = require("../Models/Denuncia");

//=========================================================================================================
// Busca uma unica denuncia (dados principais) - usuario
//=========================================================================================================
exports.verDenuncia = async(req, res, next) => {
    try{
        var denuncia = await Denuncia.getById(req.body)
        res.status(200).send(denuncia);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao buscar denuncias"
        });
    } 
}

//=========================================================================================================
// Busca todas as denuncias cadastradas no banco de dados - usuario
//=========================================================================================================
exports.verDenuncias = async(req, res, next) => {
    try{
        var denuncias = await Denuncia.getAll();
        res.status(200).send(denuncias);
    }catch(e){
        res.status(500).send([{
            "erro": "Erro ao buscar denuncias"
        }]);
    }
}

//=========================================================================================================
// Busca uma unica denuncia (dados dos residuos) - usuario
//=========================================================================================================
exports.verDenunciaResiduos = async(req, res, next) => {
    try{
        var residuos = await Denuncia.getResiduosByIdDenuncia(req.body);
        res.status(200).send(residuos);
    }catch(e){
        res.status(500).send([{
            "erro": "Erro ao buscar residuos"
        }]);
    }
}

//=========================================================================================================
// Busca uma unica denuncia (dados das imagens) - usuario
//=========================================================================================================
exports.verDenunciaFotos = async(req, res, next) => {
    try{
        var images = await Denuncia.getImages(req.body);
        res.status(200).send(images);
    }catch(e){
        res.status(500).send([{
            "erro": "Erro ao buscar denuncias"
        }]);
    }
}

//=========================================================================================================
// Busca todas as denuncias de um determinado usuario - usuario
//=========================================================================================================
exports.verDenunciasUsuario = async(req, res, next) => {
    try {
        var denuncias = await Denuncia.getByIdUsuario(req.body);
        res.status(200).send(denuncias);
    } catch (error) {
        res.status(500).send([{
            "erro": "Erro ao buscar denuncias"
        }]);
    }
}
//=========================================================================================================
// cadastra denuncia - usuario
//=========================================================================================================
exports.cadastraDenuncia = async(req, res, next) => {
    try {
        var denuncia = await Denuncia.insert(req.body);
        res.status(200).send({
            "sucesso": "Denúncia cadastrada com sucesso",
            "results": denuncia
        });
    } catch (error) {
        res.status(500).send({
            "erro": "Erro ao cadastrar denúncia"
        });
    }
}   

//=========================================================================================================
// cadastra as fotos da denuncia
// Este método é utilizado no Linux - usuario
//=========================================================================================================
exports.cadastraFoto = async(req, res, next) => {
    try {
        await Denuncia.insertImage(req.body);
        res.status(200).send({
            "sucesso": "Imagem cadastrada com sucesso"
        });
    } catch (error) {
        res.status(500).send({
            "erro": "Erro ao cadastrar imagem"
        });
    }
}

//=========================================================================================================
// cadastra os residuos da denuncia (linka a tabela de residuos com a da denuncia) - usuario
//=========================================================================================================
exports.cadastraResiduo = async(req, res, next) => {
    try {
        await Denuncia.insertResiduo(req.body);
        res.status(200).send({
            "sucesso": "Residuo cadastrado com sucesso"
        });
    } catch (error) {
        res.status(500).send({
            "erro": "Erro ao cadastrar residuo"
        });
    }
}

//=========================================================================================================
// cadastra as fotos da denuncia
// Este método é utilizado no Linux - usuario
//=========================================================================================================
exports.cadastraFotoAtendimento = async(req, res, next) => {
    try {
        await Denuncia.insertImageAtendimento(req.body);
        res.status(200).send({
            "sucesso": "Imagem cadastrada com sucesso"
        });
    } catch (error) {
        res.status(500).send({
            "erro": "Erro ao cadastrar imagem"
        });
    }
}

//=========================================================================================================
// Busca uma unica denuncia (dados das imagens) - usuario
//=========================================================================================================
exports.verDenunciaFotosAtendimento = async(req, res, next) => {
    try{
        var images = await Denuncia.getImagesAtendimento(req.body);
        res.status(200).send(images);
    }catch(e){
        res.status(500).send([{
            "erro": "Erro ao buscar imagens do atendimento"
        }]);
    }
}

//=========================================================================================================
// Troca o status da denuncia.
// A denuncia pode estar 'Em aberto', 'Atendida' ou 'Falsa'. - admin
//=========================================================================================================
exports.atualizaDenuncia = async(req, res, next) => {
    try{
        var denuncia = await Denuncia.updateStatus(req.body)
        res.status(200).send(denuncia);
    }catch(e){
        res.status(500).send({
            "erro": "Erro ao atualizar denuncia"
        });
    }
}