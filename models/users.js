const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        default: ""
    },
    admin: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    subscription: {
        type: Boolean,
        default: function () {
            return this.admin; // true if admin is true, otherwise false
        }
    },
    favorites: {
        type: [
        {
            recipe:{
                type: mongoose.Schema.Types.ObjectId,
                ref: "recipes",
            },
            addedAt: {
                type: Date,
                default: Date.now
            }
        }
        ],
    default: [] 
    },
    isActive: {
        type: Boolean,
        default: true
    }
     
},{
    timestamps:true
})

//Pre-save middleware - Based on Admin value set the role
userSchema.pre("save", async function () {
    this.role = this.admin ? "admin" : "user";
    //next();
});

const user = mongoose.model('users',userSchema)

module.exports = user;