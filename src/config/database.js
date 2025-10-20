const mongoose= require('mongoose');

const connectDB = async ()=>{
    await mongoose.connect("mongodb+srv://rakshitpant:Rakshit%402003@namastenode.zvzlc6m.mongodb.net/helloworld");
}
module.exports={connectDB};

