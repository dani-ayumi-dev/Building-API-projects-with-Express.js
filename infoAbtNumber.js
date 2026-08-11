// Build a small Express API that receives
// a number through the URL and returns information about that number.

// Expected  -> number: (ex. 7), odd: true, even: false, square: 49

const express = require("express");
const app = express();
const port = 3000;

app.get("/infoNumber/:number", (request, result)=>{
    const number = request.params.number;
    
    // if the route parameter is not a number, an error should be thrown
    if (isNaN(number)){
        return result.status(400).json({error: `${number} is not a number`})
    }

    // get the number info
    
    // odd or even?

    const even = number % 2 == 0;
    const odd = number % 2 != 0;
    result.json({
        number: number,
        odd: odd,
        even: even,
        square: number*2
        
    })


})

app.get("/infoNumber/:number/double", (req, res)=>{
    const number = req.params.number
    res.json({number: number,
            double: number * 2
    })
})

app.listen(port, ()=>{
    console.log(`Server started on port ${port}`)
})

