'use strict';

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express(); 
app.use(express.static('static'));
app.use(cors());

var rawBodySaver = function (req, res, buf, encoding) {
    if (buf && buf.length) {
        req.rawBody = buf.toString(encoding || 'utf8');
    }
};

app.use(bodyParser.json({
    limit: '50MB',
    verify: rawBodySaver
}));

app.use(bodyParser.urlencoded({
    limit: '50MB',
    extended: true,
    parameterLimit: 500,
    verify: rawBodySaver
}));

app.use(bodyParser.raw({
    verify: rawBodySaver,
    type: '*/*'
}));

// Carrega as Rotas
const user_route = require('./routes/user_route');
const admin_route = require('./routes/admin_route');

app.use('/user', user_route);
app.use('/admin', admin_route);
app.use("/", serverOnline);

function serverOnline(req, res) {
    res.send({
        status: "Online",
        message: "O servidor Ecoon está online!"
    });
}

module.exports = app;