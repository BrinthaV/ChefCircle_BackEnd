const mongoose = require("mongoose");

const dbConnection = async ()=>{
    try{
        //mongoose.connect(process.env.MONGODB_COMPASS_URI)
        mongoose.connect(process.env.MONGODB_ATLAS_URI)
        console.log("DataBase Connected")
    }catch(err){
        console.log(err)
    }
}

module.exports = dbConnection;