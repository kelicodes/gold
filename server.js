import express from 'express'
import userRouter from "./Routes/userRouter.js"
import productRouter from "./Routes/productRoute.js"
import DB from "./Config/Db.js"
import "dotenv/config"



const app=express()
const PORT = process.env.PORT || 4000
app.use(express.json())



DB()

app.use('/user',userRouter)
app.use('/products',productRouter)


app.listen(PORT,()=>{
	console.log(`listening on port ${PORT}`)
})