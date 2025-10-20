const expresss= require('express');
const mongoose = require('mongoose');
const {userAuth} =require('../middlewares/auth')
const {ConnectionRequest} = require('../models/connectionRequest');
const {User} = require('../models/user');

const requestRouter= expresss.Router();

//* req.params are always strings
//* so when we compare req.params with ObjectId fields from the db, we should convert the param to ObjectId using mongoose.Types.ObjectId(param) before comparison

requestRouter.post('/request/send/:status/:toUserId', userAuth, async (req, res) => {
    try {
      const fromUserId = req.user._id; // The authenticated user sending the request
      const toUserId = req.params.toUserId; // The user ID to whom the request is being sent
      const status = req.params.status;
      

      const allowedStatuses = ['ignore', 'interested'];
      if(!allowedStatuses.includes(status)) {
        throw new Error("Invalid status value");
      }

      //! also verify if toUserId exists in the User collection  
      const toUser = await User.findById(toUserId);
        if(!toUser) {
            res
            .status(404)
            .json({
                message:"User not found !"
            });
        }

      //! check if a connection already exists between these users
      const connectionAlreadyExists= await ConnectionRequest.findOne({
        $or:[
            {fromUserId,toUserId},
            {fromUserId:toUserId,toUserId:fromUserId},
        ]
      })

      if(connectionAlreadyExists) {
        return res.status(400)
        .send({   
            message: 'Connection request already Exists',
        })
      }

      //!if connection not exists then  create a new connection request
      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      res.send({
        message: 'Connection request sent successfully',
        data: data,
      })
    }
    catch(err){
        res.status(500).send("Error : " + err.message);
    }
});

requestRouter.post('/request/review/:status/:requestId',userAuth, async(req,res)=>{
    // logedinuser must be touserid & status must be interested
    // from userid can be anyone (only touserid can acc/rej the request)
    // validate req id
    try{
    const loggedInUser= req.user;    
    const {requestId,status} = req.params; 

     const allowedStatuses = ['accepted', 'rejected'];
      if(!allowedStatuses.includes(status)) {
        throw new Error("Invalid status value");
      }
      
      // validate request id who accepts or rejects
      // check wheter same connectionRequestId present with toUserId as loggedInUser._id and status as interested
      const connectionRequest = await ConnectionRequest.findOne(
        {
        _id:requestId,
        toUserId:loggedInUser._id,
        status:"interested"
        });    
        if(!connectionRequest) throw new Error("No such request found");

        connectionRequest.status=status;
        const data= await connectionRequest.save();

        res.json({
            "message":"Request "+ status + " successfully",
            "data":data
         });
    }
    catch(err){
        res.status(500).send("Error : " + err.message);
    }
});


module.exports = requestRouter;
