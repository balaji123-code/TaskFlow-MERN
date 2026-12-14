import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import authRoutes from "./src/routes/authRoutes.js";
import taskRoutes from "./src/routes/taskRoutes.js";
dotenv.config();
const app=express();
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_URL || "http://localhost:5173"}));
app.use(express.json({limit:"20kb"}));
app.use("/api",rateLimit({windowMs:15*60*1000,limit:300}));
app.get("/api/health",(req,res)=>res.json({status:"ok",service:"TaskFlow API"}));
app.use("/api/auth",authRoutes);
app.use("/api/tasks",taskRoutes);
app.use((req,res)=>res.status(404).json({message:"Route not found"}));
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:err.message||"Server error"});});
const port=process.env.PORT||5000;
if(!process.env.JWT_SECRET) console.warn("WARNING: Set JWT_SECRET in backend/.env");
mongoose.connect(process.env.MONGO_URI||"mongodb://127.0.0.1:27017/taskflow")
 .then(()=>app.listen(port,()=>console.log(`TaskFlow API running on ${port}`)))
 .catch(err=>{console.error("MongoDB connection failed:",err.message);process.exit(1);});
