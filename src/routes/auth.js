const express =require('express');
const {validateSignUpData} = require('../utils/validation');
const {User} = require('../models/user');
const bcrypt= require('bcrypt');
const validator = require('validator');
const{userAuth} =require('../middlewares/auth')

const authRouter= express.Router();

//! Sign Up
authRouter.post('/signup',async(req,res)=>{
    try {
        // custom validation function to validate the data before creating a user
        validateSignUpData(req); 
        const {firstName,lastName,age,emailId,gender,password,photoUrl} = req.body;
        //encrypt the password
        const hashedPassword = await bcrypt.hash(password,10);

        //console.log("ENCRYPTED PASSWORD IS : ",hashedPassword);
        
        const user = new User({
            firstName,
            lastName,
            age,
            emailId,
            gender,
            password:hashedPassword,
            photoUrl:photoUrl?photoUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrJj27IDVtjz1SlNripACki90kgEXb4g83jA&s",
        });   
        await user.save();

        // previous behavior: only send success message; user must login separately
        res.status(200).json({
            message: "User signed up successfully"
        });
    }catch(err){
          // Handle duplicate email error from MongoDB
          if (err && err.code === 11000) {
              return res.status(400).send('Email already exists');
          }
          return res.status(500).send(err.message);
    }
});

//!login 
authRouter.post('/login',async(req,res)=>{  
    try {
     const{emailId,password} = req.body;
     if(emailId.length===0 || password.length===0)throw new Error("Enter the Email and Password!");
     if(!validator.isEmail(emailId)) throw new Error("Invalid email address");

     const user = await User.findOne({emailId:emailId});
     if(!user) throw new Error(" No User found with this emailId!");

     const isPasswordValid = await bcrypt.compare(password,user.password);
     if(!isPasswordValid) throw new Error("Invalid password !");

     //const token= await jwt.sign({_id:user._id},"SFS^%838D().,<>?>"); // creating a token using jwt.sign() method and secret key should be kept safe and secure
     
     //~ important
     const token= await user.getjwt(); // using the method defined in user model to create a token
     res.cookie("token",token);

     res.json({
        "message":"User Logged in successfully",
         "data":user
        });
   
    } catch (err) {
        res.status(500).send(err.message);
    }
});

//~ remember res.cokie uses expires while: 
//! logout 
authRouter.post('/logout', async(req,res)=>{     
    // we make cookie token data null and set its expiry to current date so that it gets deleted from browser
    res.cookie("token",null,{expires:
        new Date(Date.now()),
    });
    res.send("User logged out successfully");
});


module.exports = authRouter;
