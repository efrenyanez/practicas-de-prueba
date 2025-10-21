const { Schema, model } = require("mongoose");

const ProductoSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    categoria: {
        type: String,
        required: true
    },
    marca: {
        type: String,
        required: true
    },
    modelo: {
        type: String,
        required: true
    },
    numero_serie: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    descripcion: {
        type: String,
        default: ""
    },

    precio_unitario: {
        type: Number,
        required: true
    },
    moneda: {
        type: String,
        default: "MXN"
    },
    descuento: {
        type: Number,
        default: 0
    },
    garantia_meses: {
        type: Number,
        default: 12
    },

    cantidad: {
        type: Number,
        required: true
    },
    almacen: {
        type: String,
        required: true
    },
    disponible: {
        type: Boolean,
        default: true
    },

    fecha_registro: {
        type: Date,
        default: Date.now
    },
    ultima_actualizacion: {
        type: Date,
        default: Date.now
    }
});

module.exports = model("Producto", ProductoSchema, "Productos");
