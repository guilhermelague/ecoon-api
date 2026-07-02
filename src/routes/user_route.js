'use strict';

const express = require('express');
const router = express.Router();
const user_controller = require('../controllers/user_controller');
const denuncia_controller = require('../controllers/denuncia_controller');

router.get('/ver-todos', user_controller.verTodosUsuarios);
router.post('/login', user_controller.getUsuario);
router.post('/verificar-cpf', user_controller.verificarCPFUsuario);
router.post('/cadastrar-usuario', user_controller.cadastraUsuario);
router.post('/editar-usuario', user_controller.atualizaUsuario);
router.post('/ver/todas-denuncias', denuncia_controller.verDenuncias); // mostra todas as denuncias de um determinado usuario
router.post('/ver/minhas-denuncias', denuncia_controller.verDenunciasUsuario); // mostra todas as denuncias do usuario
router.post('/ver/minha-denuncia', denuncia_controller.verDenuncia); // mostra os dados da denuncia
router.post('/ver/minha-residuos', denuncia_controller.verDenunciaResiduos); // mostra os residuos da denuncia
router.post('/ver/minha-fotos', denuncia_controller.verDenunciaFotos); // mostra as fotos da denuncia
router.post('/ver-fotos-atendimento', denuncia_controller.verDenunciaFotosAtendimento); //mostra as fotos do local depois de atenderem a denuncia
router.post('/cadastrar-denuncia', denuncia_controller.cadastraDenuncia); // cadastra a denuncia
router.post('/cadastrar-residuo', denuncia_controller.cadastraResiduo); // cadastra os residuos da denuncia
router.post('/cadastrar-foto', denuncia_controller.cadastraFoto); // cadastra as fotos da denuncia

module.exports = router;