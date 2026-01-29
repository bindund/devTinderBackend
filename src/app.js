const express = require("express")

const app = express()

app.use((req, res) => {
    res.send("hello world")
})

app.listen(8002, ()=>{
  console.log("listening 8002")
})