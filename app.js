const express = require('express');
const app = express();
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

//llamar al body-parser
app.use(bodyParser.json());
//importar las rutas
const postRoute = require('./routes/post');
app.use('/post', postRoute);
/*Middlewarers: es la llamada a una funcion cuando se presenta un 
evento en una ruta especifica
app.use('/servicios', () => {
  console.log('corriendo la middleware');
  });     
  se crean rutas*/

  app.get('/', (req, res) => {
    res.send('prueba 1 respuesta del servidor'); //ruta por defecto
  });

mongoose
  .connect("mongodb+srv://cilet2005_db_user:ApiNode2026@cluster0.tkuhimq.mongodb.net/posts_db?retryWrites=true&w=majority")
  .then((success) => app.listen(3000), console.log("conexion correcta"))
  .catch((error) => console.log("error de conexion:", error.message));