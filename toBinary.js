// Create a converter Decimal to Binary 

    // import Express library 
const express = require("express");


    // create an Express app 
const app = express();
const port = 3000;

    // Create an endpoint for the app using get function.
    // this will show the elements that will be presented once 
    // the app "receives" the get request

// 1st get param: URL that the user will access
// 2nd get param: callback function
    // callbck func params: 
    // request: req is an object containing information about the HTTP request that raised the event
    // response: response is to send back the desired HTTP response
    app.get("/to-binary/:decimal", function (request, response){
    
    //  the decimal specified will become an integer if it's not.
        const decimal = parseInt(request.params.decimal, 10)

        // request.params.decimal gets the decimal specified on the request

        // if it's not a number (NaN) an error message will be shown
        // as json
        if (isNaN(decimal)){
            return response.status(400).json({error:"Invalid decimal number"})
        }

        // define the binary number using object.toString(2)

        const binary = decimal.toString(2);

        // and make the response as a json. Inside the json there's
        // an object

        response.json({decimal: decimal,
                        binary: binary,
                        working: "yes"
                    });

        
        

    });

// .listen() is a Node method that binds my application to a port (3000)
app.listen(port, () => {console.log(`Server is running on port ${port}`)})