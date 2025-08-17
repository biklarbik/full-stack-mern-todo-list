const {Schema, model} = require("mongoose");

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        min: 0
    },
    email: {
        type:String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
}, {timestamps: true});

const UserModel = model("users", UserSchema);
module.exports = UserModel;

