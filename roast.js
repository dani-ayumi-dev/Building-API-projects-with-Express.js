// Build an Express API that roasts the user based on a word they provide.

function randomNumber(min, max){
    const aRandomFloatBet0and1 = Math.random();
    const aRandomFloatBetMinandMax = aRandomFloatBet0and1 * (max - min ) + min
    const numberAsInteger = Math.floor(aRandomFloatBetMinandMax)
    return numberAsInteger;

}
const arrayOfRoasts = [    
    "Your code works. That's about as far as the testing went.",
    "You don't have bugs. You have unexpected features.",
    "Your code is very creative. Unfortunately, creativity wasn't the requirement.",
    "You spent 30 minutes debugging something that was already working.",
    "Your variable names have more personality than your functions.",
    "You write code like you're trying to confuse future generations.",
    "Your program runs, but even it doesn't know why.",
    "You opened VS Code and somehow made the problem worse.",
    "Your code has potential. It just hasn't shown up yet.",
    "At least your error messages are consistent."]
const brutalRoasts = [
    ", your code is the reason developers invented version control.",
    ", you don't write bugs. You manufacture them at scale.",
    ", your code review would be classified as a disaster response.",
    ", Git isn't tracking your changes anymore. It's tracking your mistakes.",
    ", your program has more errors than lines of code.",
    ", you could turn a simple Hello World into a distributed system.",
    ", your code is so unreadable that even the comments gave up.",
    ", you don't need a debugger. You need a career counselor.",
    ", your application doesn't crash. It simply gives up on life.",
    ", somewhere, a senior developer just felt a disturbance in the Force."
];

const express = require("express");
const app = express();
const port = 3000;

app.get("/roast/:name", (req, res) => {
    const name = req.params.name;

    res.send(`${name} ${arrayOfRoasts[randomNumber(0, arrayOfRoasts.length)]}`)
})
app.get("/roast/:name/brutal", (req, res) => {
    const name = req.params.name;

    res.send(`${name} ${brutalRoasts[randomNumber(0, brutalRoasts.length)]}`)
})
app.listen(port, ()=>{console.log(`Express Server started on port ${port}`)})

