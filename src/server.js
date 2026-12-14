import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import config from "./config/config.js";

//const PORT = process.env.PORT || 3000;

app.listen(config.port, ()=>{
  console.log(`Server is running on port ${config.port}`);
});