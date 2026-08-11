// Build an Express API that converts a temperature from Celsius to Fahrenheit.
const express = require("express");
const app = express();
const port = 3000;

app.get("/temperature-celsius-to-fahrenheit/celsius/:celsius", (req, res)=>{
    // turn the celcius to a number
    const celsius = req.params.celsius;

    // If celsius is NaN

    if(isNaN(celsius)){
        return res.status(400).json({error: `${celsius} is not a number`})
    }


    // get the formula
    const fahrenheit = (1.8*celsius) + 32

    // add the fahrenheit result to the endpoint

    res.json({
        celsius: `${celsius}°C`,
        fahrenheit:`${fahrenheit}°F`
    })

})
// when the route parameter is a fahrenheit, celsius value will be provided by the Express server
app.get("/temperature-celsius-to-fahrenheit/fahrenheit/:fahrenheit", (req, res)=>{
    const fahrenheit = req.params.fahrenheit;

    if(isNaN(fahrenheit)){
        return res.status(400).json({
            error: `${fahrenheit} is not a number`
        })
    };
    const celsius = (fahrenheit - 32) * (5/9);
    res.json({
        fahrenheit:`${fahrenheit}°F`,
        celsius : `${celsius}°C`
    })


})

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})