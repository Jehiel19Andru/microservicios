const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const contactRoutes = require('./routes/contacts.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api2/contacts', contactRoutes);

const URI_RS1 = process.env.MONGO_URI || 'mongodb://mongo3:27017,mongo4:27017/agenda?replicaSet=rs1';
mongoose.connect(URI_RS1)
.then(() => {
    app.listen(3000, () => console.log('Servidor 2 corriendo'));
})
.catch((err) => {
    console.error(" ", err);
});
