const connection = require("../data_base");
const fs = require("fs");
class Denuncia {
    
    //=====================================================================================
    /**
     * TESTADA, OK
     * @param {Object} denuncia 
     */
    //=====================================================================================
    static async insert(denuncia){
        return new Promise(function (resolve, reject) {
            const query = 'INSERT INTO denuncia(usuario_id_usuario, nome_usuario, latitude, longitude, nome_local) VALUES (?, ?, ?, ?, ?)';
                
            const values = [denuncia.usuario_id_usuario, denuncia.nome_usuario, denuncia.latitude, denuncia.longitude, denuncia.nome_local];
    
            connection.query(query, values, function(error, results, fields){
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
     * @param {Object} image
     */
    //=====================================================================================
    static async insertImage(image){
        var cpf = image.cpf;
        var id = image.denuncia_id_denuncia;
        var file_name = image.name;
        var image = image.image;
        var caminho = "/home/ecoon/ecoon-api/static/fotos/" + cpf;// servidor online
        // var caminho = "static/fotos/" + cpf;// windows
        var local_imagem = caminho + "/" + file_name; 
        
        fs.mkdirSync(
            caminho, 
            {recursive: true}
        );

        fs.writeFileSync(
            local_imagem, //path
            image, //file
            'base64', //encode
        );
        
        return new Promise(function (resolve, reject) {
            const query = 'INSERT INTO imagens(denuncia_id_denuncia, local_imagem) VALUES (?, ?)';
            
            const values = [id, local_imagem];

            connection.query(query, values, function(error, results, fields){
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
     * @param {Object} residuo 
     */
    //=====================================================================================
    static async insertResiduo(residuo){
        return new Promise(function (resolve, reject) {
            const query = 'INSERT INTO denuncia_has_residuos(denuncia_id_denuncia, residuos_id_residuos) VALUES (?, ?)';
            
            const values = [residuo.denuncia_id_denuncia, residuo.residuos_id_residuos];
    
            connection.query(query, values, function(error, results, fields){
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
     * 
     * @param {Object} image 
     */
    //=====================================================================================
    static async insertImageAtendimento(image){
        var cpf = image.cpf;
        var id = image.denuncia_id_denuncia;
        var file_name = image.name;
        var image = image.image;
        var caminho = "/home/ecoon/ecoon-api/static/fotos-atendimento/" + cpf; //servidor online
        // var caminho = "static/fotos-atendimento/" + cpf; // windows
        var local_imagem = caminho + "/" + file_name; 
        
        fs.mkdirSync(
            caminho, 
            {recursive: true}
        );

        fs.writeFileSync(
            local_imagem, //path
            image, //file
            'base64', //encode
        );
    
        return new Promise(function (resolve, reject) {
            const query = 'INSERT INTO imagens_atendimento(denuncia_id_denuncia, local_imagem_atendimento) VALUES (?, ?)';
        
            const values = [id, local_imagem];

            connection.query(query, values, function(error, results, fields){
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
    static async getImages(body){
        return new Promise(function (resolve, reject) {
            const query = `select distinct local_imagem from denuncia 
            inner join denuncia_has_residuos 
            inner join residuos 
            inner join imagens 
            on denuncia.id_denuncia = denuncia_has_residuos.denuncia_id_denuncia 
            and residuos.id_residuos = denuncia_has_residuos.residuos_id_residuos 
            and imagens.denuncia_id_denuncia = denuncia.id_denuncia 
            where id_denuncia = ?`;
            
            const values = [body.id_denuncia];
            
            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else{
                    var images = [];
                    var i = 0;
                    results.forEach(element => {
                        try{
                            var bitmap = fs.readFileSync(element['local_imagem']);
                            var image  = new Buffer.from(bitmap).toString('base64');
                        }catch(e){
                            console.log("ERRO DE FS: " + e);
                        }

                        images[i] = {"imagem64": image}; 
                        i++;
                    });

                    resolve(images);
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
    static async getImagesAtendimento(body){
        return new Promise(function (resolve, reject) {
            const query = `select distinct local_imagem_atendimento from denuncia 
            inner join denuncia_has_residuos 
            inner join residuos 
            inner join imagens_atendimento 
            on denuncia.id_denuncia = denuncia_has_residuos.denuncia_id_denuncia 
            and residuos.id_residuos = denuncia_has_residuos.residuos_id_residuos 
            and imagens_atendimento.denuncia_id_denuncia = denuncia.id_denuncia 
            where id_denuncia = ?`;
        
            const values = [body.id_denuncia];
            
            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject({"error" : error});
                }else{
                    var images = [];
                    var i = 0;
                    results.forEach(element => {
                        try{
                            var bitmap = fs.readFileSync(element['local_imagem_atendimento']);
                            var image  = new Buffer.from(bitmap).toString('base64');
                        }catch(e){
                            console.log("ERRO DE FS: " + e);
                        }

                        images[i] = {"imagem64": image}; 
                        i++;
                    });

                    resolve(images);
                }
            });
        });
    }

    //=====================================================================================
    /**
     * 
     * @param {Object} body 
     */
    //=====================================================================================
    static async updateStatus(body){
        return new Promise(function (resolve, reject) {
            const query = 'update denuncia set status = ? where id_denuncia = ?';
        
            const values = [body.status, body.id_denuncia];

            connection.query(query, values, function(error, results, fields){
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
     * 
     */
    //=====================================================================================
    static async getAll(){
        return new Promise(function (resolve, reject) {
            const query = 'SELECT DATE_FORMAT(d.data, "%d/%m/%Y às %Hh:%imin") as data, d.nome_usuario, d.status, d.latitude, d.longitude FROM denuncia d inner join usuario on usuario.id_usuario = d.usuario_id_usuario;';
            
            connection.query(query, function(error, results, fields){
                if(error){
                    reject([{"error" : error}]);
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
    static async getByIdUsuario(body){
        return new Promise(function (resolve, reject) {
            const query = 'SELECT * FROM denuncia where usuario_id_usuario = ? order by id_denuncia desc';
            
            const values = [body.id_usuario];
    
            connection.query(query, values, function(error, results, fields){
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
     * 
     * @param {Object} body 
     */
    //=====================================================================================
    static async getById(body){
        return new Promise(function (resolve, reject) {
            const query = `select * from denuncia where id_denuncia = ?`;
        
            const values = [body.id_denuncia];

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
     * 
     * @param {Object} body 
     */
    //=====================================================================================
    static async getResiduosByIdDenuncia(body){
        return new Promise(function (resolve, reject) {
            const query = `select distinct tipo from denuncia 
            inner join denuncia_has_residuos 
            inner join residuos 
            inner join imagens on denuncia.id_denuncia = denuncia_has_residuos.denuncia_id_denuncia 
            and residuos.id_residuos = denuncia_has_residuos.residuos_id_residuos 
            and imagens.denuncia_id_denuncia = denuncia.id_denuncia 
            where id_denuncia = ?`;
            
            const values = [body.id_denuncia];

            connection.query(query, values, function(error, results, fields){
                if(error){
                    reject([{"error" : error}]);
                }else{
                    resolve(results);
                }
            });    
        });
    }    
};

module.exports = Denuncia;
