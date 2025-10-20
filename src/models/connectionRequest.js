// This is schema for handling connection requests between users

const mongoose = require('mongoose');

const connectionRequestSchema = new mongoose.Schema({
 fromUserId: {
   type: mongoose.Schema.Types.ObjectId,
   ref:"User",  //~ Reference to the User colelction
   required: true,
 },
 toUserId: {
   type: mongoose.Schema.Types.ObjectId,
   ref:"User", 
   required: true,
 },
 status:{
    type:String,
    required: true,
    enum:{
      values :["ignore","interested","accepted","rejected"],
      message: '{VALUE} is not supported'
   },
 },

},{timestamps:true});

//! schema validation to prevent fromUserId and toUserId being the same
// this is basically a middleware that runs before saving a document every time
//In Mongoose, .pre('save', …) is a middleware hook that runs before every .save() call on a document of that schema.

connectionRequestSchema.pre('save', function(next){
    const connectionRequest = this;
    //check if fromUserId and toUserId are same
    if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)){
        throw new Error("fromUserId and toUserId cannot be the same !");
    }
    next();
} )

const ConnectionRequest = mongoose.model('ConnectionRequest',connectionRequestSchema);

module.exports={ConnectionRequest};