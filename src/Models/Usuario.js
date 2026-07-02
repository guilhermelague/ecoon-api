const connection = require("../data_base");
class Usuario {
    
    static async getAll(){
        return new Promise(function (resolve, reject) {
            const query = 'select * from usuario where tipo = "user"';
        
            connection.query(query, function(error, results, fields){
                if(error){
                    reject([{"error" : error}]);
                }else{
                    resolve(results);
                }
            });
        });
    }

    static async getById(body){
        return new Promise(function (resolve, reject) {
            const query = 'select nome, cpf, DATE_FORMAT(data_cadastro, "%d/%m/%Y às %Hh:%imin") as data_cadastro, DATE_FORMAT(data_atualizacao, "%d/%m/%Y às %Hh:%imin") as data_atualizacao, status from usuario where id_usuario = ?';
        
            const values = [body.id_usuario];
            
            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else{
                    resolve(results[0]);
                }
            });
        });
    }

    //=====================================================================================
    /**
     * TESTADA, OK
     * @param {Object} body 
     */
    //=====================================================================================
    static async getUsuarioByCPF(body){
        return new Promise(function (resolve, reject) {
            const query = 'SELECT * FROM usuario where cpf = ?';
        
            const values = [body.cpf];

            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else if(results.length == 0){
                    resolve({"notFound": "Usuario não encontrado"});
                }else{
                    resolve({"found": "Usuario encontrado"});
                }
            });
        });
    }

    //=====================================================================================
    /**
     * TESTADA, OK
     * @param {Object} body 
     */
    //=====================================================================================
    static async cadastrar(body){
        var usuario = await Usuario.getUsuarioByCPF(body);

        if(usuario.notFound){
            var results = await Usuario.insert(body);
            return results;
        }else{
            return usuario;
        }
    }
    
    //=====================================================================================
    /**
     * TESTADA, OK
     * @param {Object} body 
     */
    //=====================================================================================
    static async insert(body){
        return new Promise(function (resolve, reject) {
            const query = 'INSERT INTO usuario(nome, cpf, senha)VALUES(?, ?, ?)';
            const values = [body.nome, body.cpf, body.senha];

            connection.query(query, query, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else{
                    resolve(results);
                }
            });
        });
    }

    //=====================================================================================
    /**
     * TESTADA, OK
     * @param {Object} body 
     */
    //=====================================================================================
    static async login(body){
        return new Promise(function (resolve, reject) {
            const query = 'SELECT * FROM usuario where cpf = ? and senha = ?';
            const values = [body.cpf, body.senha];

            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else if(results.length === 0){
                    resolve({erro: "Usuario não encontrado"});
                }else{
                    resolve(results[0]);
                }
            });
        });
    }

    static async update(){
        return new Promise(function (resolve, reject) {
            
        });
    }

    static async bloquearById(){
        var usuario = await Usuario.getById(body);
    
        if(usuario.status === "Bloqueado"){
            var result =  await Usuario.desbloquear(usuario);
            return result;
        }else{
            var result =  await Usuario.bloquear(usuario);
            return result;
        }
    }
    

    static async bloquear(body){
        return new Promise(function (resolve, reject) {
            const query = "UPDATE usuario SET status = 'Bloqueado' WHERE id_usuario = ?";
            
            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else{
                    resolve({"bloqueado" : "Sim"});
                }
            });
        });
    }

    static async desbloquear(body){
        return new Promise(function (resolve, reject) {
            const query = "UPDATE usuario SET status = 'Ativo' WHERE id_usuario = ?";
            
            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else{
                    resolve({"bloqueado" : "Não"});
                }
            });
        });
    }

    
};

module.exports = Usuario;
