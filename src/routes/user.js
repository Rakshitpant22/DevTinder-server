const express= require('express');
const userRouter = express.Router();
const {userAuth}=require('../middlewares/auth')
const {ConnectionRequest} = require('../models/connectionRequest');
const {User} = require('../models/user');

// get all conenction requests to a user pending;
userRouter.get('/user/requests',userAuth, async (req,res)=>{
try{
 const loggedInUser = req.user;

 const connectionrequests= await ConnectionRequest.find({
    toUserId:loggedInUser._id,
    status: "interested"
   }).populate("fromUserId",["firstName","lastName","age","gender","photoUrl"]); 

   res.json({
    "message":"Connections requests are :",
    "data": connectionrequests,
   });
}
catch(err){
    res.status(500).send("Unable to fetch Connection Requests" + err.message);
}
});

// get all the connection of a user
userRouter.get('/user/getconnections',userAuth,async(req,res)=>{
try {
    const loggedInUser=req.user;
    const connectionRequest= await ConnectionRequest.find({
      $or:[
        {fromUserId:loggedInUser._id, status:"accepted"},
        {toUserId:loggedInUser._id, status:"accepted"}
      ]
    }).populate("fromUserId",["firstName","lastName","age","gender","photoUrl"])
      .populate("toUserId",["firstName","lastName","age","gender","photoUrl"]);

      const data = connectionRequest.map((item)=>{
        if(item.fromUserId._id.toString() == loggedInUser._id.toString()){
          return item.toUserId;    // Return the OTHER user
        }
        return item.fromUserId;  // Return the OTHER user
      })

    //console.log("Data SEND FROM THIS API:",data);

    res.json({
    "message":"Here are all your connections",
    "data":data
    })

} catch (err) {
    res.status(500).send(err.message);
}
});

// Feed Api - gets the profile of other users on the platform
userRouter.get('/feed',userAuth,async (req,res)=>{
    try {
    const loggedInUser=req.user;

    const page = parseInt(req.query.page)||1;
    const limitusers = parseInt(req.query.limit)||15;
    const skipusers = parseInt((page-1)*limitusers);

    // find all the req eiether sent or recieved
    const connectionRequest = await ConnectionRequest.find({
       $or:[
       {fromUserId:loggedInUser._id},
       {toUserId:loggedInUser._id}
       ]
    }).select("fromUserId  toUserId");
     //console.log(connectionRequest);
      
      const hideUsersfromFeed = new Set(); // ~ [need only user's _id set]
      hideUsersfromFeed.add(loggedInUser._id.toString()) //user itself 
      // ! In js convert raw object into string bcs even if 2 object with same value are unique bcs(In Js, objects (including ObjectId instances from Mongoose) are compared by reference, not by value.)

      connectionRequest.forEach((key)=> {   
        hideUsersfromFeed.add(key.fromUserId.toString());
        hideUsersfromFeed.add(key.toUserId.toString());      
     })
     // console.log(hideUsersfromFeed);
      
      // Now in User table return those users who's is not in the set;
      // ! Here mongoose is smart can compare _id (obj) with set(strings) 
      // Mongoose sees that _id is of type ObjectId, and the array contains strings that look like valid ObjectId hex values.
      // It automatically casts those strings into ObjectId instances before querying MongoDB.
      const UsersThatCanBeOnFeed = await User.find({
        _id: {$nin : Array.from(hideUsersfromFeed)},
      }).select("firstName lastName age gender photoUrl")
      .skip(skipusers)
      .limit(limitusers)

      //console.log(UsersThatCanBeOnFeed);

    res.send({
       "message":" User's feed",
       "data": UsersThatCanBeOnFeed
    });
        
    } catch (err) {
    res.status(500).send("Feed can't be Loaded : " + err.message);
}
})

  module.exports = userRouter;
//module.exports = {userRouter};
