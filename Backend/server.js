import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import urlRoutes from "./routes/url.js";


dotenv.config()

const app = express();

//Middlewares
app.use(cors({
    origin:process.env.FRONTEND_URL,
    methods:["GET","POST"]
}))  //Middleware to handle cross origin from frontend
app.use(express.json()) //Middleware to parse json data otherwise it will give undefined
app.use("/",urlRoutes);


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("database connected successfully");
    app.listen(process.env.PORT,()=>{
        console.log("Server is listening on port 3000")
    })
})
.catch((err)=>{
    console.log("Database not connected", err);
})




