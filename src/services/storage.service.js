
import { readJSON, writeJSON } from "./file.util.js";
import { v4 as uuid } from "uuid";
import path from "path";

const base = "storage";

export async function saveStorage({type,query,result,client}){

  const file = path.join(base, type + ".json");

  const data = readJSON(file);

  data.push({
    id:uuid(),
    type,
    query,
    result,
    client,
    createdAt:new Date().toISOString()
  });

  writeJSON(file,data);

}

export function getStorage(type){

  const file = path.join(base,type + ".json");

  return readJSON(file);

}
