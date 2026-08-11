// import the express lib

const express = require("express");

// create the app 

const app = express();

// define the routes of the app using get
app.get("/say-hello", function(req, res){
    res.send("<h1>hello word<h1>")
    
});

// start the server

app.listen(3000, ()=>{console.log("done")})