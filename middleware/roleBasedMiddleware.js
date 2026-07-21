const authorizedAdminRole = (...roles)=>{

    return (req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({ message: "Access Denied: Only Admin can access!" });
        }
        next();
    }
}
module.exports = authorizedAdminRole;