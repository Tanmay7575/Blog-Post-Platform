import express from 'express'
import cors from "cors";
import mongoose from 'mongoose';
import userRoute from './src/routes/User.js';
import postRoute from './src/routes/Post.js'
import ratingRoute from './src/routes/Rating.js'
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';

dotenv.config();
const port=8080;
const app=express();

const allowedOrigins = [
  "https://blog-post-platform-mu.vercel.app",
  "http://localhost:5173" 
];
app.use(cors({
  origin: allowedOrigins,
  credentials:true,
}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDb Connected Successfully..");
    } catch (error) {
        console.error("MongoDb Connection Failed",error);
        process.exit(1);
    }
}
connectDB();


app.use("/api",userRoute);
app.use("/api/post",postRoute);
app.use("/api/rating",ratingRoute)

app.get("/login",()=>{
  console.log("new  ")
})

app.listen(port,()=>{
    console.log("app running on port 8080");
});

