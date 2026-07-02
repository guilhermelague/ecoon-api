'use strict';

const express = require('express');
const router = express.Router();
const user_controller = require('../controllers/user_controller');
const denuncia_controller = require('../controllers/denuncia_controller');

router.post('/login', user_controller.getUsuario);
router.get('/ver-todas', denuncia_controller.verDenuncias); //mostra todas as denuncias cadastradas
router.get('/ver-todos', user_controller.verTodosUsuarios); //mostra todos os usuarios cadastrados
router.post('/atualizar-denuncia', denuncia_controller.atualizaDenuncia); //atualiza o status
router.post('/ver-denuncia', denuncia_controller.verDenuncia); // mostra os dados de uma determinada denuncia
router.post('/ver-residuos', denuncia_controller.verDenunciaResiduos); // mostra os residuos de uma determinada denuncia
router.post('/ver-fotos', denuncia_controller.verDenunciaFotos); // mostra as fotos de uma determinada denuncia
router.post('/ver-usuario', user_controller.verUsuario); // mostra os dados de uma determinado usuario
router.post('/editar-usuario', user_controller.atualizaUsuario); // atualiza os dados do usuario

router.post('/cadastrar-fotos', denuncia_controller.cadastraFotoAtendimento);
router.post('/ver-fotos-atendimento', denuncia_controller.verDenunciaFotosAtendimento);
router.post('/bloquear-usuario', user_controller.bloquearUsuario);

module.exports = router;