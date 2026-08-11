// import express with require

const express = require("express");
const { error } = require("node:console");

// create Express app

const app = express();
const port = 3000
// define GET route

app.get("/show-color/:color", (req, res)=>{
    var color = req.params.color;

    // Filter the hex value so it's an integer
    res.send(`<style>#text{background-color:${color}</style><p id="text">this is the color</p>`)

});

// start the server using listener


app.listen(port, ()=>{console.log(`server started in port ${port}`)})