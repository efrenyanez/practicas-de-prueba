const Producto = require("../models/electronica.model");

const guardar = async (req, res) => {
    try {
        const {
            nombre,
            categoria,
            marca,
            modelo,
            numero_serie,
            descripcion,
            precio_unitario,
            moneda,
            descuento,
            garantia_meses,
            cantidad,
            almacen,
            disponible
        } = req.body;

        // Validar campos obligatorios
        if (!nombre || !categoria || !marca || !modelo || !numero_serie || !precio_unitario || !cantidad || !almacen) {
            return res.status(400).json({
                status: "error",
                message: "Todos los campos obligatorios deben completarse"
            });
        }

        // Crear nuevo producto
        const nuevoProducto = new Producto({
            nombre,
            categoria,
            marca,
            modelo,
            numero_serie,
            descripcion,
            precio_unitario,
            moneda,
            descuento,
            garantia_meses,
            cantidad,
            almacen,
            disponible
        });

        const productoGuardado = await nuevoProducto.save();

        return res.status(201).json({
            status: "success",
            message: "Producto registrado correctamente",
            data: productoGuardado
        });

    } catch (error) {
        console.log("ERROR al guardar producto", error);
        return res.status(500).json({
            status: "error",
            message: "Error en el servidor",
            error: error.message
        });
    }
};

module.exports = {
    guardar
};
