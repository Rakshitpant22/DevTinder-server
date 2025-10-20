// this is a middleware to authenticate the user using JWT token
// read token from cookies and verify it and find the user from the db

const jwt= require('jsonwebtoken');
const { User } = require('../models/user');

const userAuth= async (req,res,next)=>{
   try{
    if (req.method === "OPTIONS") {
       return res.sendStatus(200);
     }
     
 const {token} = req.cookies; // read token from cookies
 if(!token) return res.status(401).send("Please Login!")

 // jwt.verify is synchronous (or throws) when used without a callback; use directly
 const decodedObj = jwt.verify(token,"SFS^%838D().,<>?>");

 const {_id}=decodedObj; //same way const userid= decodedObj.id;

 const user= await User.findById(_id);
 if(!user) return res.status(404).send("User not found");

 req.user = user; // i have attched the user that matches in the db and then next();
 return next(); // if everything is fine then call next to proceed to the next middleware or route handler
 } catch(err){
    // If headers were already sent, don't try to send again
    if (res.headersSent) return;
    return res.status(500).send(err.message);
 }
};

module.exports={userAuth};
