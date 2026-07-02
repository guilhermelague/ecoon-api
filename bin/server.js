'use strict'

const debug = require('debug')('AppResiduos:server');
const http = require('http');
const app = require('../src/app');
const os = require('os');

const {SERVER} = require("../Config");

console.log("*=====================================================================*");
console.log("*                         Eco-on API                                  *");
console.log("*=====================================================================*");

var ifaces = os.networkInterfaces();

Object.keys(ifaces).forEach(function (ifname) {
  var alias = 0;

  ifaces[ifname].forEach(function (iface) {
    if ('IPv4' !== iface.family || iface.internal !== false) {
      return;
    }

    if (alias >= 1) {
      console.log(ifname + ": " + alias, iface.address);
    } else {
      console.log(ifname + ": " + iface.address);
    }
    ++alias;
  });
});

app.set('port', SERVER.PORT);

const server = http.createServer(app);

server.listen(SERVER.PORT);
server.on('error', onError);
server.on('listening', onListening);

console.log('API rodando na porta ' + SERVER.PORT);


function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  const bind = typeof SERVER.PORT === 'string' ? 'Pipe ' + SERVER.PORT : 'PORTA: ' + SERVER.PORT;

  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' REQUER PRIVILÉGIOS ELEVADOS!');
      process.exit(1);
    break;
    case 'EADDRINUSE':
      console.error(bind + ' ESTÁ EM USO!');
      process.exit(1);
    break;
    default:
      throw error;
  }
}

function onListening() {
  const addr = server.address();
  const bind = typeof addr === 'string' ? 'pipe ' + addr : 'PORTA: ' + addr.port;
  debug('Listening on ' + bind);
}