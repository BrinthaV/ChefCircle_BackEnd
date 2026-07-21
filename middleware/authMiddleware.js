const jwtToken = require("jsonwebtoken")
console.log("jwtToken",jwtToken)

const allowedUser = (req,res,next)=>{
    try{
        const authHeader =  req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({ message: "No Token. Access denied" });
        }
        const decodedInfo = jwtToken.verify(authHeader.split(" ")[1], process.env.JWT_SECRET_KEY)
        req.user = decodedInfo;
        next();
    }catch(err){
        res.status(401).json({status:"Failure",message:"Token InValid", error: err.message})
    }
    
}

module.exports = allowedUser;