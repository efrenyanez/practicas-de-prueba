// 1.- importar express

const express = require("express");

// 2.- Crear router

const router = express.Router();

// 3.- Cargar el controlador

const ProyectoController = require("../controllers/Proyecto.controller");

// 4.- Definir rutas

router.post("/guardarRegistro", ProyectoController.guardar);
router.get("/listarproyectos", ProyectoController.ListarTodos);
router.get("/buscarProyecto/:id", ProyectoController.proyectoPorId);
router.delete("/eliminarProyecto/:id", ProyectoController.eliminarProyecto);
router.patch("/actualizarProyecto/:id", ProyectoController.actualizarProyecto);
// 5.- Exportar rutas

module.exports = router;