
import { PORT } from "./src/config/config.js"
import server from "./src/server.js"

server.listen(PORT,()=>{
    console.log(`app  and socket running  http://localhost:${PORT}`)
})