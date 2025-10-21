// peliculas.controller.js

// 1.- Importar el modelo que vamos a ocupar en este controlador
const Pelicula = require("../models/pelicula.model");

// 2.- Crear métodos (acciones)

// Guardar Registro
const guardar = async (req, res) => {
    try {
        // 1.- Recibir los datos
        const {
            Titulo,
            Descripcion,
            Genero,
            Duracion_Minutos,
            Clasificacion,
            Año_Estreno,
            Idioma,
            Subtitulos,
            Portada,
            Director,
            Reparto,
            Productora,
            Pais_Origen,
            Disponible,
            Fecha_Ingreso,
            Veces_Rentada
        } = req.body;

        // 2.- Validar datos obligatorios
        if (!Titulo || !Descripcion || !Genero || !Duracion_Minutos || !Clasificacion || !Año_Estreno || !Idioma || !Director || !Reparto || !Productora || !Pais_Origen) {
            return res.status(400).json({
                status: "Error",
                message: "Favor de llenar todos los campos obligatorios"
            });
        }

        // 3.- Crear objeto usando el modelo
        const nuevaPelicula = new Pelicula({
            Titulo,
            Descripcion,
            Genero,
            Duracion_Minutos,
            Clasificacion,
            Año_Estreno,
            Idioma,
            Subtitulos: Subtitulos || [],
            Portada: Portada || "portada-default.jpg",
            Director,
            Reparto,
            Productora,
            Pais_Origen,
            Disponible: Disponible !== undefined ? Disponible : true,
            Fecha_Ingreso,
            Veces_Rentada: Veces_Rentada || 0
        });

        // 4.- Guardar ese objeto en la BD
        const peliculaGuardada = await nuevaPelicula.save();

        // 5.- Devolver una respuesta
        return res.status(201).json({
            status: "success",
            message: "Película guardada correctamente",
            data: peliculaGuardada
        });

    } catch (error) {
        console.log("ERROR al guardar película", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
};

// 3.- Exportar métodos
module.exports = {
    guardar,
};
