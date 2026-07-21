
exports.registerValidator=async (req, res, next)=>{
      const { username, email, password, admin } = await req.body;

      if (username == null || email == null || password == null || admin == null ){
        return res.status(400).json({message: "All fields are Required"})
      }

      if (typeof username !== 'string'){
        return res.status(400).json({message: "UserName must be a string"})
      }
      if (typeof email !== 'string'){
        return res.status(400).json({message: "Email must be a String"})
      }
      if (typeof password !== 'string'){
        return res.status(400).json({message: "Password must be a String"})
      }
      if (typeof admin !== 'boolean'){
        return res.status(400).json({message: "role must be a Boolean"})
      }
      console.log("Inside registerValidator")
      next()
};

exports.loginValidator=async(req, res, next)=>{
      const { email, password } = await req.body;

      if (email == null || password == null){
        return res.status(400).json({message: "All fields are Required"})
      }

      if (typeof email !== 'string'){
        return res.status(400).json({message: "Email must be a String"})
      }
      if (typeof password !== 'string'){
        return res.status(400).json({message: "Password must be a string"})
      }

      next()
};
