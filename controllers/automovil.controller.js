// 1.- Importar modelo
const Automovil = require("../models/automovil.model");

// 2.- Crear métodos (acciones)

// Guardar un nuevo automóvil
const guardar = async (req, res) => {
    try {
        const {
            Marca,
            Modelo,
            Año,
            Color,
            Placas,
            Numero_Serie,
            Nombre_Propietario,
            Apellido_Paterno,
            Apellido_Materno,
            Telefono,
            Direccion,
            Tipo_Servicio,
            Fecha_Ingreso,
            Fecha_Salida,
            Estatus,
            Observaciones
        } = req.body;

        // Validar campos obligatorios
        if (!Marca || !Modelo || !Año || !Color || !Placas || !Numero_Serie || !Nombre_Propietario || !Apellido_Paterno || !Apellido_Materno || !Telefono || !Direccion || !Tipo_Servicio || !Fecha_Ingreso) {
            return res.status(400).json({
                status: "Error",
                message: "Todos los campos obligatorios deben ser completados"
            });
        }

        // Crear objeto usando el modelo
        const nuevoAutomovil = new Automovil({
            Marca,
            Modelo,
            Año,
            Color,
            Placas,
            Numero_Serie,
            Nombre_Propietario,
            Apellido_Paterno,
            Apellido_Materno,
            Telefono,
            Direccion,
            Tipo_Servicio,
            Fecha_Ingreso,
            Fecha_Salida: Fecha_Salida || null,
            Estatus: Estatus || "Pendiente",
            Observaciones: Observaciones || ""
        });

        // Guardar en la base de datos
        const automovilGuardado = await nuevoAutomovil.save();

        // Devolver respuesta
        return res.status(201).json({
            status: "success",
            message: "Automóvil registrado correctamente",
            data: automovilGuardado
        });

    } catch (error) {
        console.log("ERROR al guardar automóvil", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
};

// 3.- Exportar métodos
module.exports = {
    guardar
};
