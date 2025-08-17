// Coded at hoome by Abdelillah A.
require('dotenv').config({path: './dev.env'}) ; //Load fron dev.env specifically
const express = require('express');
const app = express();
const _PORT = 3001;
const cors = require("cors");
app.use(cors());
app.use(express.json());

//konikt to dbase
const username = process.env.USERNAME,
      password = process.env.PASSWORD,
      database = process.env.DB;

const mongoose = require("mongoose");

//Encode each component seperately
const encodeUserName = encodeURIComponent(username);
const encodePassword = encodeURIComponent(password);
const encodeDatabase = encodeURIComponent(database);

//Construct each component seperately
const connectionString = `mongodb+srv://${encodeUserName}:${encodePassword}@cluster0.xaxyi2a.mongodb.net/${encodeDatabase}?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.connect(connectionString)
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.error("MongoDB connection error: ", err));



//imbort user model
const UserModel = require('./models/Users');

//get request
app.get("/users", async (req, res)=>{
  const users = await UserModel.find();
  res.json(users);
})


app.post("/createUser", async(req, res) => {
  console.log("💌 Received data from frontend: ", req.body);

  try{
    const newUser = new UserModel(req.body);
    await newUser.save();
    console.log("✅ User saved to DB");
    res.json(newUser);
  }catch(err){
    console.error("❌ Error saving user:", err.message);
    res.status(500).json({error: err.message});
  }
});

app.listen(_PORT, () => {
  console.log('Server works!');
});

