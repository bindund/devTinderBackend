const isAdminAuth = (req, res , next) => {
   const token = "abc"
   const isAdmin = token === "abc"
   if(!isAdmin){
    res.status(402).send("Unauthorised")
   }else{
    next()
   }
}


const userAuth  = (re, res , next) => {
    try {
       
    }
    catch(err) { 

    }
}

module.exports = {isAdminAuth , userAuth}