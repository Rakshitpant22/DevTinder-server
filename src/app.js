const express = require('express');
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const http = require('http')

const {connectDB} = require('./config/database');
const {validateSignUpData} = require('./utils/validation');
const {userAuth} = require('./middlewares/auth');

app.use(cors({
  origin: "http://localhost:5173",
  credentials:true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json()); 
app.use(cookieParser());

const authRouter = require('./routes/auth');
const profileRouter = require('./routes/profile');
const requestRouter = require('./routes/requests');
const userRouter = require('./routes/user');
const initializeSocket = require('./utils/socket');

app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', requestRouter);
app.use('/', userRouter);

//! create server for Socket.io
const server = http.createServer(app);
initializeSocket(server);

connectDB()
  .then(() => {
    console.log("Database connected");
  }).catch((err) => {
    console.log("Not connected");
  });

server.listen(4000, () => {
  console.log('Server is running on port 4000');
});
// app.listen(4000, () => {
//   console.log('Server is running on port 4000');
// });
