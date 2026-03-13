const express = require('express'); // express es un framework de Node.js que se utiliza para crear aplicaciones web y APIs, lo que facilita la gestión de rutas, solicitudes y respuestas en una aplicación web
const cors = require('cors'); // cors es un middleware de Node.js que se utiliza para habilitar el intercambio de recursos de origen cruzado (CORS) en una aplicación web, lo que permite que los recursos de una aplicación web sean solicitados desde un dominio diferente al que sirve la aplicación, lo que es útil para permitir la comunicación entre el frontend y el backend de una aplicación web que se ejecutan en dominios diferentes
const mongoose = require('mongoose'); // mongoose es una biblioteca de JavaScript que proporciona una solución basada en esquemas para modelar los datos de la aplicación y facilitar la interacción con la base de datos MongoDB, lo que permite definir modelos de datos, realizar validaciones, consultas y operaciones de manera más sencilla y estructurada
const rutasUsuario = require('./routes/auth.route.js'); // importamos las rutas de autenticación de la aplicación, que se encuentran en el archivo auth.route.js dentro de la carpeta routes

const app = express(); // creamos una instancia de la aplicación express, que es el framework que utilizaremos para crear el servidor y manejar las rutas de la aplicación

app.use(cors()); // habilitamos el middleware de cors para permitir el intercambio de recursos de origen cruzado en la aplicación

app.use(express.json()); // habilitamos el middleware de express para analizar el cuerpo de las solicitudes entrantes en formato JSON, lo que permite acceder a los datos enviados por el cliente en el cuerpo de la solicitud a través de req.body
app.use(cors()); // habilitamos el middleware de cors para permitir el intercambio de recursos de origen cruzado en la aplicación
app.use('/api1/users', rutasUsuario); // configuramos las rutas de autenticación de la aplicación, lo que significa que todas las rutas definidas en auth.route.js estarán disponibles bajo el prefijo /api/auth, por ejemplo, la ruta para registrar un nuevo usuario estará disponible en /api/auth/register


app.get("/",(req, res) => res.json({message: "Hola Mundo"})); // definimos una ruta GET para la raíz de la aplicación, que responde con un mensaje de bienvenida en formato JSON cuando se accede a la ruta "/"

const URI_RS0 = process.env.MONGO_URI || 'mongodb://mongo:27017,mongo2:27017/agenda?replicaSet=rs0';

mongoose.connect(URI_RS0)
    .then(() => {
        app.listen(3000, () => console.log('Servidor iniciado en el puerto 3000'));
    }).catch((err) => {
        console.log('Error al conectar a MongoDB' + err);
    });
