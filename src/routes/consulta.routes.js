
import express from "express";
import { consultar } from "../services/consulta.service.js";
import { saveStorage } from "../services/storage.service.js";
import apiKeyAuth from "../middlewares/apiKeyAuth.js";

const router = express.Router();

router.get("/consulta/:tipo/:valor", apiKeyAuth, async(req,res)=>{

  try{

    const {tipo,valor}=req.params;

    const result = await consultar(tipo,valor);

    await saveStorage({
      type:tipo,
      query:valor,
      result,
      client:req.client
    });

    res.json({
      success:true,
      type:tipo,
      query:valor,
      result
    });

  }catch(e){

    res.status(500).json({
      error:e.message
    });

  }

});

export default router;
