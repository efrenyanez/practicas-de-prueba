// rutas/peliculas.routes.js

// 1.- Importar express
const express = require("express");

// 2.- Crear router
const router = express.Router();

// 3.- Cargar el controlador
const peliculasController = require("../controllers/peliculas.controller");

// 4.- Definir rutas
router.post("/PeliculaRegistro", peliculasController.guardar);

// 5.- Exportar router
module.exports = router;
