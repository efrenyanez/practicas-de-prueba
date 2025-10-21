// 1.- Importar Schema y model de mongose

const { Schema, model } = require("mongoose");
const { trim } = require("validator");

// 2.- Crear schema (es la estructura de cada documento de tipo proyecto)

const ProyectoSchema = new Schema({
    // propiedades del esquema

    nombre: {
        type: String,
        require: true,
        trim: true,
    },
    descripcion: {
        type: String,
        require: true
    },
    status: {
        type: String,
        require: true
    },
    costo: {
        type: Number,
        require: false,
    },
    Imagen: {
        type: String,
        default: "imagen-por-default.jpg",
    },
    created_at: {
        type: Date,
        default: Date.now,
    }
});

// 3.- Crear  el modelo, indicarle la coleccion donde se va a guardar los documentos



// 4.- Exportar el modelo

/**
 * module.exports = model(
 *      "NombreDelModelo",
 *      NombreDelSchemaQueUtilizaranParaCrearElModelo
 *      "NombreDeLaConexionEnBD"
 * )
 */

module.exports = model(
    "Proyecto",
    ProyectoSchema,
    "Proyectos"
);