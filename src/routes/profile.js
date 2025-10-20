const expresss= require('express');
const {userAuth} =require('../middlewares/auth')
const {validateProfileData} = require('../utils/validation');
const {User} = require('../models/user');
const bcrypt= require('bcrypt');

const profileRouter= expresss.Router();

profileRouter.get('/profile/view',userAuth, async(req,res)=>{
 try{
 const user=req.user;
 res.send(user); 
}
catch{
     res.status(500).send("Error in fetching profile");
}
});

profileRouter.post("/profile/edit",userAuth, async (req,res)=>{
try{
    if(!validateProfileData(req)) throw new Error("Invalid data");
    const loggedInUser = req.user;
    Object.keys(req.body).forEach((key)=>{
        loggedInUser[key]= req.body[key]; // updating the user object with new data
    });
    await loggedInUser.save(); // saving the updated user object to the db
    
    res.json({
        "message":"Profile updated successfully",
        "data":loggedInUser, 
});
}catch(err){
    res.status(500).send(err.message);
}
});

//^ Same way of updating using findByIdAndUpdate
// profileRouter.patch('/profile/edit',userAuth, async (req,res)=>{
// try{
//     if(!validateProfileData(req)) throw new Error("Invalid data");
//     const loggedInUser = req.user;
//     const updateduser = await User.findByIdAndUpdate({_id:loggedInUser._id},req.body,{new:true});

//     console.log("UPDATED USER IS : ",updateduser); 
//     res.send("Profile updated successfully");

// }catch(err){
//     res.status(500).send("Error : " + err.message);
// }
//  });

//! forgot password API
profileRouter.post('/profile/changePassword',userAuth,async(req,res)=>{
try {
    const loggedInUser = req.user;
    const {oldpassword,newpassword}=req.body;

    // const user = await User.findById(loggedInUser._id);
  
    const isOldPasswordValid = await bcrypt.compare(oldpassword,loggedInUser.password);
    if(!isOldPasswordValid){
         throw new Error("User entered wrong old password");
    }
    if(newpassword.length<5){
         throw new Error("Password must be of minimum 5 length ");
    }

    const newEncPassword = await bcrypt.hash(newpassword,10);

    loggedInUser.password=newEncPassword;
    loggedInUser.save();
    res.json({
        "message": " Password Updated Successfully",
        "data": loggedInUser
    })

} catch (err) {
     res.status(500).send(err.message);
}
});

module.exports = profileRouter;