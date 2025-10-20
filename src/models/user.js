const mongoose= require('mongoose');
const validator = require('validator');

const userSchema= new mongoose.Schema({
firstName:{
    type:String,
    required:true,
},
lastName:{
    type:String,
},
age:{
    type:Number,
},
photoUrl: {
    type: String,
    default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrJj27IDVtjz1SlNripACki90kgEXb4g83jA&s",
},
emailId:{
    type:String,
    required:true,
    unique:true,
    validate(value){
        if(!validator.isEmail(value)){
            throw new Error("Invalid email address");
        }
    }
},
//  

gender:{
    type:String,
    lowercase:true,
    validate(value){ // custom validation can also be passd in the schema
        if(!["male","female","other"].includes(value)){
            throw new Error("Invalid gender");
        }
    }
},
password:{
    type:String,
    required:true,
}
}, {timestamps:true});

const jwt= require('jsonwebtoken');
userSchema.methods.getjwt= async function(){
    const user=this; //~ this objects to the particular user document
    const token= await jwt.sign({_id:user._id},"SFS^%838D().,<>?>"); 
    return token;
}

const User = mongoose.model('User',userSchema);
module.exports={User};