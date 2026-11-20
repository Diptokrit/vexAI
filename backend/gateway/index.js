import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"

//loads variabke from .env
dotenv.config()

const port = process.env.PORT

const app = express();

app.get("/" , (req,res) => {
    res.json({message: "hello from gateway"})
})

//connecting to auth
app.use("/auth",proxy(process.env.AUTH_SERVICE))
app.listen(port ,() => {
    console.log(`gateway started at port ${port}`)
})
