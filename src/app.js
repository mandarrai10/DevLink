const express = require("express");  //Import require to our app

const app = express();  //By calling the express function we are creating an express js application

app.use("/test",(req,res) =>{
    res.send("Not global anymmore. I am test now!");
})

app.listen(7777, () =>{
    console.log("Server is up and running on port number 7777...")
});