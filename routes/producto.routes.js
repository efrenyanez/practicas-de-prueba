const express = require("express");
const router = express.Router();

const productoController = require("../controllers/producto.controller");

// Endpoint para registrar un producto
router.post("/RegistrarProducto", productoController.guardar);

module.exports = router;
