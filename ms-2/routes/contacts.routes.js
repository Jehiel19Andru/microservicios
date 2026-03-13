const router = require('express').Router();
const Contact = require('../models/Contact');
const auth = require('../middleware/auth.middleware');

router.use(auth);

// Crear un nuevo contacto
router.post("/", auth, async (req, res) => {
    const contact = await Contact.create({
        userId: req.user.id, // obtenemos el id del usuario del token decodificado en el middleware de autenticación
        ...req.body,

    });
    res.status(201).json(contact);
});

router.get("/", async (req, res) => { // ruta, middleware, async, callback que recibe la petición y la respuesta
    const contacts = await Contact.find({
        userId: req.user.id
    });
    res.status(200).json(contacts);
});

router.delete("/:id", async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        return res.status(404).json({ message: "Contact not found" });
    }
    if (contact.userId.toString() !== req.user.id) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Contact deleted successfully" });
});

router.put("/:id", async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: "Contact not found" });
        }
        if (contact.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const updatedContact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedContact);
    } catch (error) {
        res.status(500).json({ message: "Error updating contact" });
    }
});
    
module.exports = router;