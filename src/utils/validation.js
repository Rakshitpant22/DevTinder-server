const validator = require('validator');

const validateSignUpData = (req)=>{
    const {firstName,lastName,age,emailId,gender}=req.body; //extracting data from req body

    if(!firstName)throw new Error("First name is required");
    else if(firstName.length <3 || firstName.length >15)throw new Error("First name must be in between 3 to 15 length");
    else if(!emailId)throw new Error("Email is required");
    else if(!gender)throw new Error("Gender is required");
    else if(!validator.isEmail(emailId)) throw new Error("Invalid email address");
};


const validateProfileData = (req) => {
   // console.log("backend",firstName,lastName,emailId,age,gender,photoUrl);
    const allowedEditMethods = ["firstName", "lastName", "emailId", "age", "gender","photoUrl"];
    const isEditValid = Object.keys(req.body).every(item => 
        allowedEditMethods.includes(item)
   );

   return isEditValid;
}

module.exports={validateSignUpData,validateProfileData};