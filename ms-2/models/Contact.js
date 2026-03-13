const moongose = require('mongoose');

const ContactSchema = new moongose.Schema({
    userId: {type:String, required:true}, 
    name: String,
    phone: String,
    email: String 
});

module.exports = moongose.model("Contact", ContactSchema);