const express = require("express")
const connectDB = require("./config/database")
const User = require("./models/user")

const app = express()

app.use(express.json())

app.post("/createUser" , async (req, res)=>{
   const user = new User(req.body)
   try{
    await user.save(user)
    res.send("successful")
   }
   catch(err){
    res.status(400).send("unauthorised")

   }
})


connectDB()
.then(() => {
    console.log("connected DB")
    app.listen(8002 , (req, res) => {
    console.log("listing")
})

})
.catch((err) => {
    console.log("err",err)

})
