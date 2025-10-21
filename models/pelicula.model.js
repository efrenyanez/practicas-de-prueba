const { Schema, model } = require("mongoose");

const Pelicula = new Schema({
    // Datos principales de la película
    Titulo: {
        type: String,
        require: true,
        trim: true
    },
    Descripcion: {
        type: String,
        require: true
    },
    Genero: {
        type: [String],
        require: true
    },
    Duracion_Minutos: {
        type: Number,
        require: true
    },
    Clasificacion: {
        type: String,
        require: true
    },
    Año_Estreno: {
        type: Number,
        require: true
    },
    Idioma: {
        type: String,
        require: true
    },
    Subtitulos: {
        type: [String],
        default: []
    },
    Portada: {
        type: String,
        default: "portada-default.jpg"
    },

    // Detalles de producción
    Director: {
        type: String,
        require: true
    },
    Reparto: {
        type: [String],
        require: true
    },
    Productora: {
        type: String,
        require: true
    },
    Pais_Origen: {
        type: String,
        require: true
    },

    // Disponibilidad
    Disponible: {
        type: Boolean,
        default: true
    },
    Fecha_Ingreso: {
        type: Date,
        require: true
    },
    Veces_Rentada: {
        type: Number,
        default: 0
    }
});

module.exports = model("Pelicula", Pelicula, "Peliculas");
