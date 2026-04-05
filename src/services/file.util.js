
import fs from "fs";

export function readJSON(file){

  if(!fs.existsSync(file)){
    fs.writeFileSync(file, "[]");
  }

  const data = fs.readFileSync(file);

  return JSON.parse(data);
}

export function writeJSON(file,data){

  fs.writeFileSync(file, JSON.stringify(data,null,2));

}
