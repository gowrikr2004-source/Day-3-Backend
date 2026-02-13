//1.install mongoose using npm i mongoose
//2.import mongoose
var mongoose=require("mongoose");

//connect to db
//mongoose
//    .connect("connection string")
//     .then(()=>{})
//    .catch(()=>{})


    mongoose
    .connect("mongodb+srv://test:test@cluster0.3jtxep4.mongodb.net/test?appName=Cluster0")
    .then(()=>{
        console.log('Db connected')
    })
    .catch((err)=>{
        console.log(err)
    });