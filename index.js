// 1.- Importar dependencias 
const express = require("express");
const cors = require("cors");
// 1.1.- Importar conection del archivo database/conection.js

const connection = require("./database/conection");

// 1.2.- Usar conection
connection();


// 1.3 Importar rutas

const proyectoRoutes = require("./routes/proyecto.routes");
const alumnosRoutes = require("./routes/alumnos.routes");
const automovilRoutes = require("./routes/automovil.routes");
const productoRoutes = require("./routes/producto.routes");
const peliculasRoutes = require("./routes/peliculas.routes");


const { version } = require("mongoose");

// 2.- Crear Servidor 

const app = express();

//importacion de swagger

const swaggerUI = require("swagger-ui-express");
const swaggerDocumentation = require("./swagger.json"); // JSON con require


const PORT = 3690;
const productos = [{
    Nombre: "1",
    Precio: "150",
    Descripción: "esto es para pruebas",
    Marca: "Lays"
},
{
    Nombre: "2",
    Precio: "15",
    Descripción: "esto es para pruebas",
    Marca: "Coca-Cola"
},
{
    Nombre: "3",
    Precio: "25",
    Descripción: "esto es para pruebas",
    Marca: "Lala"
},
{
    Nombre: "4",
    Precio: "32",
    Descripción: "cerveza",
    Marca: "Modelo"
},
{
    Nombre: "5",
    Precio: "45",
    Descripción: "cerveza",
    Marca: "Corona"
},
{
    Nombre: "6",
    Precio: "32",
    Descripción: "cerveza",
    Marca: "victoria"
},
{
    Nombre: "7",
    Precio: "97",
    Descripción: "Botana",
    Marca: "Sabritas"
},
{
    Nombre: "8",
    Precio: "45",
    Descripción: "botana",
    Marca: "Barcel"
},
{
    Nombre: "9",
    Precio: "50",
    Descripción: "galletas",
    Marca: "gamesa"
},
{
    Nombre: "10",
    Precio: "7",
    Descripción: "galettas",
    Marca: "Tia rosa"
},
{
    Nombre: "11",
    Precio: "42",
    Descripción: "zapatos",
    Marca: "Nike"
},
{
    Nombre: "12",
    Precio: "3",
    Descripción: "zapatos",
    Marca: "Adidas"
},
{
    Nombre: "13",
    Precio: "12",
    Descripción: "zapatos",
    Marca: "Convers"
},
{
    Nombre: "14",
    Precio: "4",
    Descripción: "zapatos",
    Marca: "Jordan"
},
{
    Nombre: "15",
    Precio: "456",
    Descripción: "Consola",
    Marca: "Xbox"
},
{
    Nombre: "16",
    Precio: "42",
    Descripción: "Consola",
    Marca: "Playstation"
},
{
    Nombre: "17",
    Precio: "4",
    Descripción: "Consola",
    Marca: "Nintendo"
},
{
    Nombre: "18",
    Precio: "4220",
    Descripción: "Automovil",
    Marca: "Ford"
},
{
    Nombre: "19",
    Precio: "5220",
    Descripción: "Automovil",
    Marca: "Tesla"
},
{
    Nombre: "20",
    Precio: "4220",
    Descripción: "juguete",
    Marca: "Hazbro"
}];

// 3.- Configurar Cors

app.use(cors());

//mandar a llamar swagger ui

app.use("/doc", swaggerUI.serve, swaggerUI.setup(swaggerDocumentation));

// 4.- Convertir los datos del body a objetos 

app.use(express.json());
app.use(express.urlencoded(
    {
        extended: true,
    }
));



// 5.- cargar rutas y crear endpoints de prueba

app.use("/api/v1/proyecto", proyectoRoutes);
app.use("/api/v1/alumno", alumnosRoutes);
app.use("/api/v1/automovil", automovilRoutes);
app.use("/api/v1/producto", productoRoutes);
app.use("/api/v1/pelicula", peliculasRoutes);


app.get("/", (req, res) => {
    return res.status(200).send(
        `
        <h1>UTSH</h1>
        <table>
        <tr>
        <th>Nombre</th>
        <th>Precio</th>
        <th>Marca</th>
        </tr>
        <tr>
        <td>Camisa</td>
        <td>$300</td>   
        <td>Zara</td>
        </tr>
        <tr>
        <td>Zapatos</td>
        <td>$900</td>
        <td>Nike</td>
        </tr>
        <tr>   
        <td>Audífonos</td>
        <td>$450</td>
        <td>Sony</td>
        </tr>
        <tr>
        <td>Mochila</td>
        <td>$600</td>
        <td>Adidas</td>
        </tr>
        <tr>
        <td>Reloj</td>
        <td>$1200</td>
        <td>Casio</td>
        </tr>
        </table>
        `
    )
});


app.get("/usuarios", (req, res) => {
    return res.status(200).json(
        {
            data: ["juan", "rodigro", "maria", "jose"],
            message: "Todo ok",
            info: {
                version: "1.1.1",
                actualizado: "Agosto-2025"
            }
        }
    )
})

app.get("/productos", (req, res) => {
    return res.status(200).json(
        productos
    )
})

app.get("/Best-productos", (req, res) => {
    return res.status(200).json(
        bestproducts = productos.slice(-5)
    )
})

// 6.- Poner el servidor a escuchar

app.listen(PORT, () => {
    console.log(`El server is running on http://localhost:${PORT}`);
})