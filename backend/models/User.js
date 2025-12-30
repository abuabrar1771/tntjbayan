import mongoose from "mongoose"

const schema = new mongoose.Schema({
    uname:{
        type: String,
        required: true
    },
    emailid:{
        type: String,
        required: true,
        unique: true
    },
    pass:{
        type: String,
        required: true,
    },
    role:{
        type: String,
        default: "user"
    },
     mobileno:{
        type: String,
        required: true,
    },
},{timestamps: true});

export const User = mongoose.model("User",schema);
