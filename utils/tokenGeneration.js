const jwtToken = require("jsonwebtoken")

const tokenGeneration = (user) => {
    console.log("USER PASSED TO JWT:", user);
    console.log("ID:", user._id);
    console.log("ROLE:", user.role);

    console.log("JWT PAYLOAD CHECK:", {
        id: user._id,
        role: user.role
    });
    return jwtToken.sign(
    {
        id:user._id,
        role:user.role,
    },
    process.env.JWT_SECRET_KEY,
    {expiresIn:"1d"});
    
}

module.exports = tokenGeneration;