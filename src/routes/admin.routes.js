
import express from "express";
import jwt from "jsonwebtoken";
import adminAuth from "../middlewares/adminAuth.js";
import { getLogs } from "../services/log.service.js";
import { getStorage } from "../services/storage.service.js";

const router = express.Router();

router.post("/login",(req,res)=>{

  const {user,password}=req.body;

  if(user===process.env.ADMIN_USER && password===process.env.ADMIN_PASSWORD){

    const token = jwt.sign({user},process.env.JWT_SECRET);

    return res.json({token});

  }

  res.status(401).json({error:"invalid login"});

});

router.get("/logs",adminAuth,(req,res)=>{

  res.json(getLogs());

});

router.get("/storage/:tipo",adminAuth,(req,res)=>{

  res.json(getStorage(req.params.tipo));

});

export default router;
