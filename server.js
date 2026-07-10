const express = require('express');//import express from express
const mongoose = require('mongoose');//import mongoose
const app = express();//function call :[express()]
const dns=require("dns"); //if mongo not connected
const { createTask, getTasks, deleteTasks }=require('./controllers/taskController');
const cors = require("cors");


 dns.setServers(["8.8.8.8","8.8.4.4"])  //if mongo not connected

// pasting your connecting urls string
const MONGODB_URI = "mongodb+srv://adith:y90IuEu0U9uq1lk8@cluster0.1fkir9l.mongodb.net/?appName=Cluster0";
mongoose.connect(MONGODB_URI).then(()=>{
    console.log("Mongo connected successfully..")
}).catch((err)=>{
    console.log("Mongo connected failed..",err)
})
app.use(cors());
app.use(express.json())
app.listen(4000,()=>{
    console.log('Server is running on port:4000');
})
// ->events,port number ,callback function
// http //localhost :4000 
// to run a 
// BUilding API using HTTP request methods(GET,POST,PUT,DELETE)

app.post("/create",createTask)
app.get("/",getTasks)
app.delete("/:id",deleteTasks)
// req=request
// res=response