// 1.- importar express

const express = require("express");

// 2.- Crear router

const router = express.Router();

// 3.- Cargar el controlador

const alumnoController = require("../controllers/alumnos.controller");

// 4.- Definir rutas

router.post("/AlumnoRegistro", alumnoController.guardar);

// 5.- Exportar rutas

module.exports = router;