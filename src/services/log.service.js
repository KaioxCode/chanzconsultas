
import { readJSON, writeJSON } from "./file.util.js";

const file = "storage/logs.json";

export function saveLog(log){

  const logs = readJSON(file);

  logs.push(log);

  writeJSON(file,logs);

}

export function getLogs(){

  return readJSON(file);

}
