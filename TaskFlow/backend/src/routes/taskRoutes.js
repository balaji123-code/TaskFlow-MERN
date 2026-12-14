import {Router} from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";
const router=Router();router.use(auth);
const validId=id=>mongoose.Types.ObjectId.isValid(id);
router.get("/",async(req,res,next)=>{
 try{
  const filter={user:req.user.id};
  if(["Pending","In Progress","Completed"].includes(req.query.status))filter.status=req.query.status;
  if(["Low","Medium","High"].includes(req.query.priority))filter.priority=req.query.priority;
  if(req.query.search)filter.title={$regex:req.query.search.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),$options:"i"};
  const tasks=await Task.find(filter).sort({createdAt:-1}).limit(200);
  res.json({tasks});
 }catch(e){next(e);}
});
router.get("/stats",async(req,res,next)=>{
 try{const tasks=await Task.find({user:req.user.id});const today=new Date();today.setHours(0,0,0,0);
 res.json({total:tasks.length,pending:tasks.filter(t=>t.status==="Pending").length,inProgress:tasks.filter(t=>t.status==="In Progress").length,completed:tasks.filter(t=>t.status==="Completed").length,overdue:tasks.filter(t=>t.dueDate&&t.dueDate<today&&t.status!=="Completed").length});}catch(e){next(e);}
});
router.post("/",async(req,res,next)=>{
 try{const {title,description,priority,status,dueDate}=req.body;if(!title||title.trim().length<2)return res.status(400).json({message:"Title must contain at least 2 characters"});
 const task=await Task.create({title,description,priority,status,dueDate:dueDate||null,user:req.user.id});res.status(201).json({task});}catch(e){next(e);}
});
router.put("/:id",async(req,res,next)=>{
 try{if(!validId(req.params.id))return res.status(400).json({message:"Invalid task ID"});
 const allowed=["title","description","priority","status","dueDate"];const update={};for(const key of allowed)if(req.body[key]!==undefined)update[key]=req.body[key];
 const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.user.id},update,{new:true,runValidators:true});
 if(!task)return res.status(404).json({message:"Task not found"});res.json({task});}catch(e){next(e);}
});
router.delete("/:id",async(req,res,next)=>{
 try{if(!validId(req.params.id))return res.status(400).json({message:"Invalid task ID"});
 const task=await Task.findOneAndDelete({_id:req.params.id,user:req.user.id});if(!task)return res.status(404).json({message:"Task not found"});res.json({message:"Task deleted"});}catch(e){next(e);}
});
export default router;
