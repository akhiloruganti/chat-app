const chat=require('./models/chats.js')
const mongoose=require('mongoose')

main().then(()=>{console.log("connection to database successfull.")})
.catch(err=>console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/first');
}

    const chats = [
  {
    form: "akhil",
    to: "aqi",
    msg: "hello how are you?"
  },
  {
    form: "raj",
    to: "sneha",
    msg: "did you complete the assignment?"
  },
  {
    form: "sneha",
    to: "raj",
    msg: "yes, I submitted it yesterday."
  },
  {
    form: "arjun",
    to: "meera",
    msg: "let's catch up this weekend!"
  },
  {
    form: "meera",
    to: "arjun",
    msg: "sure, Saturday works for me."
  },
  {
    form: "vikram",
    to: "kavya",
    msg: "good morning, hope you have a great day!"
  },
  {
    form: "kavya",
    to: "vikram",
    msg: "thank you! same to you "
  },
  {
    form: "ananya",
    to: "rohan",
    msg: "are you coming to class today?"
  },
  {
    form: "rohan",
    to: "ananya",
    msg: "yes, Ill be there in 10 minutes."
  },
  {
    form: "priya",
    to: "aditya",
    msg: "lets revise before the exam."
  }
]



chat.insertMany(chats).then((res)=>{
    console.log(res);
})