const { Schema, model } = require("mongoose");
const { trim } = require("validator");

const Alumnos = new Schema({
    // propiedades del esquema

    Nombre: {
        type: String,
        require: true,
        trim: true,
    },
    Apellido_M: {
        type: String,
        require: true
    },
    Apellido_P: {
        type: String,
        require: true
    },
    Matricula: {
        type: Number,
        require: true
    },
    Curp: {
        type: String,
        require: true
    },
    Foto: {
        type: String,
        default: "imagen-por-default.jpg",
    },
    Nombre_Padre: {
        type: String,
        require: true
    },
    Nombre_Madre: {
        type: String,
        require: true
    },
    Telefono_Estudiante: {
        type: Number,
        require: true
    },
    Telefono_Madre: {
        type: Number,
        require: true
    },
    Telefono_Padre: {
        type: Number,
        require: true
    },
    Carrera: {
        type: String,
        require: true
    },
    Cuatrimeste: {
        type: Number,
        require: true
    },
    Grupo: {
        type: String,
        require: true
    },
    Becado: {
        type: Boolean,
        require: true
    },
    Fecha_de_ingreso: {
        type: Date,
        require: true
    }

}

);

module.exports = model(
    "Alumnos",
    Alumnos,
    "Alumnos"
);