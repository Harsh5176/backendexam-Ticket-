const Mongoose = require('mongoose');

const roleSchema = new Mongoose.Schema({
    name: {
        type: String,
        enum: ["Manager", "User", "Supporter"],
        required: true,
        unique: true
    }
});

module.exports = Mongoose.model('Role', roleSchema);