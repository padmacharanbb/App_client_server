//people_server -server(index.js)

//step 1:Load the Packages (common for all projects)

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//step 2:Create the express app
const app = express();

// to tell app about if any request has json data ,should understand it.
app.use(express.json());

//Tell the app : "Allow other URL's to interact and share"
app.use(cors());

//step 3:connection to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testdb")

// if connection works 
.then(()=>console.log(" MongoDB Connected"))

//if connection fails
.catch(err => console.log("MongoDB Error",err));


//step 4:Define Models

const person = mongoose.model("Person",new mongoose.Schema({name:String,age:Number}),"people");


//step 5:Define CRUD routes GET/POST

//READ -(GET request)
app.get("/",async(req ,res)=>{
    try{
        const people = await person.find().sort({name:1});
        res.json(people); 
    }catch(e){
        res.status(500).json({error:e.message});
    }
});

//CREATE -(POST request)
app.post("/",async(req ,res)=>{
    try{
        const people = await person.create({
            name: req.body.name,
            age: Number(req.body.age)
        });
        res.status(201).json(people);
    }catch(e){
        res.status(400).json({error:e.message});
    }
});

//Step 6:starting the server
app.listen(4000,()=> console.log("Express API Server is running in 4000 port"));
