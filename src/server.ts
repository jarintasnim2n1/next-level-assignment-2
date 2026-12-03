import app from "./app"
import { config } from "./config/env"
import { initDatabase } from "./config/initDb"

const startServer=async()=>{
    try{

        initDatabase();
      app.listen(config.port,()=>{
        console.log(`Server is running on Port ${config.port}`)
      })
    }catch(error){
     console.error("Failed to connect server", error)
    }
}

startServer();