const socket = require("socket.io");

const initializeSocket = (server) => {
  const io = socket(server, {
    cors: {
      origin: "http://localhost:5173",
    },
  })

  io.on("connection", (socket) => {
    // Handle events

  socket.on("joinChat",({firstname, userId, targetUserId}) => {
    const roomId = [userId,targetUserId].sort().join("_");
    socket.join(roomId);
    //console.log(firstname +" joined connection Room :",roomId);
  });

  socket.on("sendMessage",({firstname, userId, targetUserId,text}) => {
    const roomId = [userId,targetUserId].sort().join("_");

   // console.log(firstname,"send a message = ",text)

  // broadcast to everyone in the room except the sender
  socket.to(roomId).emit("messageRecieved",{firstname,text, userId})

  });
    socket.on("disconnect",() => {})
  });
}
module.exports = initializeSocket;
