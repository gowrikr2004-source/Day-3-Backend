//1.npm init
//2.npm i express-installed express
//3.importing express
var express=require("express");
var port=3000;
require("./db");
//import the model file
var user=require("./model");
//intiailizing express
var app= express();

//middleware
app.use(express.json());
//API
//to add data to db
app.post("/",async(req,res)=>{
    try{
        await user(req.body).save();
        res.send("Data Added successfully!!");
    }catch(error){
        console.log(error);
    }
    }
);
app.get("/t",async (req,res)=>
{
    try{
        const users=await user.find();
            res.send(users)
            }catch(error){
        console.log(error);
    }
      }  )
    
//app.method('/url',(req,res)=>{})
    app.get("/",(req,res)=>{
        res.send("Welcome to node");
    });
    app.get("/l",(req,res)=>{
        res.send("Welcome to Login page");
    });
//server in listening mode
app.listen(port,()=>{
console.log(`Server is running in ${port} `)
})
