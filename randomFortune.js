// Build an API that gives the user a random fortune.

const arrayOfFortunes = [
    "You will understand APIs eventually.",
    "Your next bug will be caused by a missing semicolon.",
    "You will spend 30 minutes debugging a typo.",
    "Stack Overflow will know the answer.",
    "Today is a good day to refactor something you shouldn't touch."
]

const express = require("express");
const app = express();
const port = 3000;

function randomNumber(min,max){
 
    return Math.floor(Math.random() * (max - min) ) + min
}


app.get("/your-random-fortune-is/", (req,res)=>{
    function randomNumber(min,max){
 
    return Math.floor(Math.random() *(max - min) ) + min
}
    // get a random number from the range 0 to arrayOfFortunes.length
    res.send(arrayOfFortunes[randomNumber(0, arrayOfFortunes.length)])

});

app.listen(port, ()=>{
    console.log(`Server started on port ${port}`)
})