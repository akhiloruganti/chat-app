const express=require('express')
const mongoose=require('mongoose')
const path=require('path')
const chat=require('./models/chats.js')
const methodOverride = require('method-override');


const app=express()
app.use(methodOverride('_method'));
app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended:true}));
main().then(()=>{console.log("connection to database successfull.")})
.catch(err=>console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/first');
}


app.get("/chats",async(req,res)=>{
    const Allchats=await chat.find();
    res.render("index.ejs",{Allchats});
})



app.get("/chats/new",(req,res)=>{
    res.render("forms.ejs");
})


app.delete("/chats/:id/delete", async (req, res) => {
    try {
        await chat.findByIdAndDelete(req.params.id);
        res.redirect("/chats"); // or "/chats" depending on your chat list route
    } catch (err) {
        res.send("Failed to delete chat: " + err);
    }
});

app.get("/chats/:id/edit", async (req, res) => {
    try {
        const chatted = await chat.findById(req.params.id);
        if (!chatted) return res.send("Chat not found");
        res.render("editform.ejs", { chatted });
    } catch (err) {
        res.send("Error: " + err);
    }
});

app.put("/chats/:id", async (req, res) => {
    try {
        const { form, to, msg } = req.body;
        await chat.findByIdAndUpdate(req.params.id, { form, to, msg ,runValidators:true});
        console.log("working")
        res.redirect("/chats"); // redirect to your chat list page
    } catch (err) {
        res.send("Failed to update chat: " + err);
    }
   
});



app.post("/chats/new",(req,res)=>{
    const {form,to,msg,date}=req.body;
    const chat1=new chat({
        form:form,
        to:to,
        msg:msg,
    });
    chat1.save().then((res)=>console.log(res)).catch(err=>{
        console.log(err);
    })
    res.redirect("/chats");
})











app.get("/",(req,res)=>{
    res.send("connected to server!!");
})
app.listen(8080,()=>{
    console.log("server is listening on port 8080");
})