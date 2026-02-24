use('mi_base_de_datos_edgr');

db.usuarios.insertOne({
    nombre:"David Garcia",
    edad:16,
    email:"david-garcia@ejemplo.com",
    isActive: false,
    saldo: 1631285.1255,
    fechaRegistro: new Date(),
    genero:"Masculino",
    ciudad:"L.A",
    idiomas: ["Español","Ingles"],
    numerosTelefono:["81 86 54 7890","14 56 8747"]

});