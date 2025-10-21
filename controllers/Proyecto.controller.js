//proyecto.controller.js

// 1.- Importar el modelo que vamos a ocupar en este controlador

const Proyecto = require("../models/proyecto.model");

// 2.- Crear metodos ( acciones )

// Guardar Registro

const guardar = async (req, res) => {
    try {

        // 1.- Recibir los datos

        const { nombre, descripcion, status, costo, imagen } = req.body;

        // 2.- Validar datos obligatorios

        if (!nombre || !descripcion || !status) {
            res.status(400).json({
                status: "Error",
                message: "Los campos nombre, descripcion y status, son obligatorios"
            })
        }
        // 3.- Crear objeto usando el modelo

        const nuevoProyecto = new Proyecto({
            nombre,
            descripcion,
            status,
            costo: costo || 0,
            imagen: imagen || "default.png"
        })

        // 4.- Guardar ese objeto en la BD

        const proyectoGuardado = await nuevoProyecto.save();

        // 5.- Devolver una respuesta

        return res.status(201).json({
            status: "success",
            message: "Proyecto guardado correctamente",
            data: proyectoGuardado
        })

    } catch (error) {
        console.log("ERROR al guardar proyecto", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
};

//ObtenerTodos

const ListarTodos = async (req, res) => {
    try {
        //1.- obtener datos de la BD

        console.log('listar')

        const ProyectosBD = await Proyecto.find();
        console.log(ProyectosBD);

        //2.- responder

        return res.status(200).json({
            status: "success",
            message: "Todo los proyectos almacenados en BD",
            data: ProyectosBD
        })

    } catch (error) {
        console.log("ERROR al listar proyectos", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
};

//ObtenerPorID

const proyectoPorId = async (req, res) => {
    try {

        // 1.- Recoger el parametro de la url

        const id = req.params.id;

        // 2.- Buscar en la base de datos

        const proyectoBuscando = await Proyecto.findById(id);

        // 3,. Si no eviste, responder 

        if (!proyectoBuscando) {
            return res.status(404).json({
                status: "error",
                message: "Proyecto no encontrado en la bD"
            })
        }

        // 4.- Si si esxiste responder ok 200

        return res.status(200).json({
            status: "success",
            message: "Proyecto encontrado en la BD",
            data: proyectoBuscando
        })

    } catch (error) {
        console.log("ERROR al encontrar proyectos", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
}

//Eliminar 

const eliminarProyecto = async (req, res) => {
    try {
        // 1.- Recoger el parametro id de la url

        const id = req.params.id;

        // 2.- Buscar, eliminar y obtener el documento eliminado

        const ProyectoEliminado = await Proyecto.findByIdAndDelete(id).lean();

        // 3.- Si no existe, responder 404

        if (!ProyectoEliminado) {
            return res.status(404).json({
                status: "error",
                message: "Proyecto no encontrado"
            })
        }

        // 4.- Si si existe, Responder Ok

        return res.status(200).json({
            status: "success",
            message: "Proyecto eliminado correctamente",
            data: ProyectoEliminado
        })

    } catch (error) {
        console.log("ERROR al eliminar proyectos", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
}

// Actualizar

const actualizarProyecto = async (req, res) => {
    try {

        // 1.- Recoger el parametro id de la url

        const id = req.params.id;

        // 2.- Recibir los datos a actualizar desde el body

        const { nombre, descripcion, status, costo, imagen } = req.body;

        // 3.- validar que almenos un campo venga para actualizar

        if (!nombre && !descripcion && !status && !costo && !imagen) {
            return res.status(400).json({
                status: "error",
                message: "Debe proporcionar a menos un campo para actualizar",

            })
        }

        // 4.-  Crear objeto con solo los campos que bienen en la solicitud o en body

        const datosActualizar = {};

        if (nombre) datosActualizar.nombre = nombre;
        if (descripcion) datosActualizar.descripcion = descripcion;
        if (status) datosActualizar.status = status;
        if (costo) datosActualizar.costo = costo;
        if (imagen) datosActualizar.imagen = imagen;

        // Buscar y actualizar el proyecto en la BD

        const proyectoActualizado = await Proyecto.findByIdAndUpdate(id, datosActualizar, {
            new: true, //Devuelve el documento actualizado
            runValidators: true, // Ejecuta las validaciones del schema
        })

        // 6.- Si no existe el proyecto responder un 404

        if (!proyectoActualizado){
            return res.status(404).json({
                status: "error",
                message: "Proyecto no encontrado",
            })
        }

        // 7.- Si existe el proyecto y si lo actualizl, responder 200 ok

        return res.status(200).json({
            status: "success",
            message: "Proyecto actualizado correctamente",
            data: proyectoActualizado
        })

    } catch (error) {
        console.log("ERROR al actualizar proyectos", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
}

// 3.- Exportar metodos

module.exports = {
    guardar,
    ListarTodos,
    proyectoPorId,
    eliminarProyecto,
    actualizarProyecto
};