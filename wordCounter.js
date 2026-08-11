// Build an Express API that receives a sentence through
//  a route parameter and returns information about it.

// example /info-about/:hello-world
// expected output: {value: hello-world, type: string, word-count: 11}


const express = require("express");
const app = express();
const port = 3000;

app.get("/info-about/:value", (req, res)=>{
    var value = req.params.value;
    const charCount = value.length

    // Logic: find the "-" in my string. The number of words will be number of "-" in my string 
    // plus 1. Example: if I have 1 "-", it means there are two words
    var count = 0;
    // if value can be a number, it will be converted to a Number
    if (!isNaN(value)){
        value = Number(value)
    }else{
        for(c of value){
        if(c === "-"){
            count ++
        }
    }}
    
    const wordCount = count + 1
    res.json({
        value: value,
        type: typeof value,
        characters:charCount,
        wordCount : wordCount,
    });

})

// A route that shows the reversed string
function reverse(value){
    return value.split("").reverse().join("")
}
app.get("/info-about/:value/reversed", (req, res)=>{
    var value = req.params.value
    res.json({
        value: value,
        reversed: reverse(value)
    })

})

app.listen(port, ()=>{
    console.log(`Server starts on port${port}`)
})

