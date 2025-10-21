//proyecto.controller.js

// 1.- Importar el modelo que vamos a ocupar en este controlador

const alumno = require("../models/alumnos.model");

// 2.- Crear metodos ( acciones )

// Guardar Registro

const guardar = async (req, res)=>{
    try {

        // 1.- Recibir los datos

        const {Nombre, Apellido_M, Apellido_P,Matricula,Curp,Foto,Nombre_Padre,Nombre_Madre,Telefono_Estudiante,Telefono_Madre,Telefono_Padre,Carrera,Cuatrimeste,Becado,}=req.body;

        // 2.- Validar datos obligatorios

        if (!Nombre || !Apellido_M || !Apellido_P || !Matricula || !Curp){
            res.status(400).json({
                status:"Error",
                message:"Favor de llenar todo los campos"
            })
        }
        // 3.- Crear objeto usando el modelo

        const NuevoAlumno = new alumno({ 
            Nombre, 
            Apellido_M, 
            Apellido_P,
            Matricula,
            Curp,
            Foto: Foto || "Imagen_default.png",
            Nombre_Padre,
            Nombre_Madre,
            Telefono_Estudiante, 
            Telefono_Madre, 
            Telefono_Padre,
            Carrera, 
            Cuatrimeste, 
            Becado ,
        })

        // 4.- Guardar ese objeto en la BD,

        const alumnoGuardado = await NuevoAlumno.save();

        // 5.- Devolver una respuesta

        return res.status(201).json({
            status: "success",
            message: "Proyecto guardado correctamente",
            data: alumnoGuardado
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

// 3.- Exportar metodos

module.exports = {
    guardar,
};