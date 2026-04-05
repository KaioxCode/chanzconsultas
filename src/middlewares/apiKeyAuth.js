
export default function apiKeyAuth(req,res,next){

  const key = req.headers['x-api-key'];

  const allowed = (process.env.API_KEYS || '').split(',');

  if(!key || !allowed.includes(key)){
    return res.status(401).json({error:"Invalid API key"});
  }

  req.client = key;

  next();
}
