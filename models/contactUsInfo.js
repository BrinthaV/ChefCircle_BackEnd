const mongoose = require("mongoose")

const contactUsInfoSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    subject: {
        type: String,
        required: true
    },
    messageInfo: {
        type: String,
        required: true
    } 
},{
    timestamps:true
})

const contactUsInfo = mongoose.model('contactUsInfos',contactUsInfoSchema)

module.exports = contactUsInfo;