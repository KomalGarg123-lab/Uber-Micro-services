const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
        select: false, //select: false → Mongoose will not return this field by default when querying
        //const user = await userModel.findOne({ email }).select('+password');
        //+password overrides select: false
        //Useful for verifying password during login
    }
})


module.exports = mongoose.model('user', userSchema);