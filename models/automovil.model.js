const { Schema, model } = require("mongoose");

const AutomovilSchema = new Schema({
    // Datos del automóvil
    Marca: {
        type: String,
        required: true,
        trim: true
    },
    Modelo: {
        type: String,
        required: true,
        trim: true
    },
    Año: {
        type: Number,
        required: true
    },
    Color: {
        type: String,
        required: true
    },
    Placas: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    Numero_Serie: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    // Datos del propietario
    Nombre_Propietario: {
        type: String,
        required: true,
        trim: true
    },
    Apellido_Paterno: {
        type: String,
        required: true
    },
    Apellido_Materno: {
        type: String,
        required: true
    },
    Telefono: {
        type: Number,
        required: true
    },
    Direccion: {
        type: String,
        required: true
    },

    // Datos del servicio
    Tipo_Servicio: {
        type: String,
        required: true
    },
    Fecha_Ingreso: {
        type: Date,
        required: true
    },
    Fecha_Salida: {
        type: Date
    },
    Estatus: {
        type: String,
        enum: ["Pendiente", "En Proceso", "Completado"],
        default: "Pendiente"
    },
    Observaciones: {
        type: String,
        default: ""
    }
});

module.exports = model("Automovil", AutomovilSchema, "Automoviles");
