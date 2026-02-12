// 1. Cargar la libreria

const express = require('express');
const app = express();
const port = 3000;

// 2. Configuración documento JSON

app.use(express.json());

// Base de datos
const items = [
  {
    id: 1,
    nombre: "Laptop HP",
    categoria: "Tecnología",
    precio: 1.200.000,
    disponible: true,
    stock: 15
  },
  {
    id: 2,
    nombre: "Mouse",
    categoria: "Accesorios",
    precio: 45.000,
    disponible: true,
    stock: 50
  },
  {
    id: 3,
    nombre: "Teclado",
    categoria: "Accesorios",
    precio: 80.000,
    disponible: false,
    stock: 0
  },
  {
    id: 4,
    nombre: "Monitor Samsung 24\"",
    categoria: "Tecnología",
    precio: 347.000,
    disponible: true,
    stock: 20
  },
  {
    id: 5,
    nombre: "Audífonos Sony",
    categoria: "Audio",
    precio: 210.000,
    disponible: true,
    stock: 12
  },
  {
    id: 6,
    nombre: "Tablet",
    categoria: "Tecnología",
    precio: 600.000,
    disponible: true,
    stock: 8
  },
  {
    id: 7,
    nombre: "Disco Duro Externo",
    categoria: "Almacenamiento",
    precio: 95.000,
    disponible: true,
    stock: 30
  },
  {
    id: 8,
    nombre: "Impresora",
    categoria: "Oficina",
    precio: 530.000,
    disponible: false,
    stock: 0
  },
  {
    id: 9,
    nombre: "Silla Gamer",
    categoria: "Muebles",
    precio: 280.000,
    disponible: true,
    stock: 5
  },
  {
    id: 10,
    nombre: "Router",
    categoria: "Redes",
    precio: 270.000,
    disponible: true,
    stock: 18
  }
];

// 3. Crear ruta raiz

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Practica 1 Servidor Web</title>
        <style>
          body {
            font-family: Arial;
            background-color: #f4f4f4;
            text-align: center;
            padding: 50px;
          }
          h1 {
            color: #2c3e50;
          }
          p {
            font-size: 18px;
          }
        </style>
      </head>
      <body>
        <h1>Bienvenido a la API de Productos</h1>
        <p>Esta API permite consultar una lista de productos.</p>
        <p>Versión: v1.0.0</p>
      </body>
    </html>
  `);
});

 // Crear ruta de listado

app.get('/api/v1/items', (req, res) => {
  res.json(items);
});

// Crear ruta de estado

app.get('/api/v1/status', (req, res) => {
  res.json({
    version: "v1.0.0",
    fecha: new Date()
  });
});

// 4. Encender el servidor

app.listen(port, () => {
  console.log(`Servidor activo en el puerto ${port}`);
});
