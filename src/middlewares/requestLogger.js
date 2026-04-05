
import { saveLog } from "../services/log.service.js";

export default async function requestLogger(req,res,next){

  const start = Date.now();

  res.on("finish", ()=>{

    const time = Date.now() - start;

    saveLog({
      route:req.originalUrl,
      method:req.method,
      status:res.statusCode,
      ip:req.ip,
      responseTime:time,
      createdAt:new Date().toISOString()
    });

  });

  next();
}
