const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => { // req sirve para obtener los datos del cliente, res para enviar la respuesta al cliente y next para pasar al siguiente middleware
    const token = req.headers.authorization?.split(" ")[1]; // obtenemos el token del header de la petición
    // validar el token
    if (!token) {
        return res.status(401).json({
            message: "No token provided"
        });
    }
    
    try {
        const decoded = jwt.verify(token, "asdilvjsdñlbksb9878643609");
        req.user = decoded; // guardamos la información del usuario decodificada en el objeto req para que pueda ser utilizada en los siguientes middlewares o rutas
        next();
    } catch (error) {
        res.status(403).json({
            message: "Invalid token"
        })
    }
}
