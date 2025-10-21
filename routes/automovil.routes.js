// 1.- Importar express
const express = require("express");

// 2.- Crear router
const router = express.Router();

// 3.- Cargar el controlador
const automovilController = require("../controllers/automovil.controller");

// 4.- Definir rutas
router.post("/RegistrarAutomovil", automovilController.guardar);

// 5.- Exportar rutas
module.exports = router;
