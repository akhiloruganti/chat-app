const mongoose=require('mongoose')

const ChatSchema=new mongoose.Schema(
    {
        form:{
            type:String,
            required:true,
        },
        to:{
            type:String,
            required:true,
        },
        msg:{
            type:String,
        },
        createdAt:{
            type:Date,
            default:Date.now,
        }
    }
);
const chat=mongoose.model("Chat",ChatSchema);
module.exports=chat;