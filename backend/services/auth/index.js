import express from "express"
import dotenv from "dotenv"

import connectDb from "./config/db.js"

//loads variabke from .env
dotenv.config()

const port = process.env.PORT

const app = express();

app.get("/" , (req,res) => {
    res.json({message: "hello from auth"})
})

app.listen(port ,() => {
    console.log(`auth started at port ${port}`)
    connectDb()
});