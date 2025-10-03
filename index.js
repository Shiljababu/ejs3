import express from "express"
import router from "./router/userRouter.js"
const app = express()
app.use(router)
app.use(express.json())
const PORT = 3000
app.listen(PORT,()=>{
    console.log(`server started running at http://localhost:${PORT}`);
    
})