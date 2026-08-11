// Fake Pet Adoption API

// Build an Express API where users can "adopt" fictional pets.

const express = require("express");
const { all } = require("proxy-addr");
const app = express();
const port = 3000;

// an array containing pet data as objects (simulating a database )
const pets = [
    {
        id: 1,
        name: "Biscoito",
        species: "dog",
        adopted: false
    },

    {
        id: 2,
        name: "Thor",
        species: "dog",
        adopted: true,
    }, 
    {
        id: 3,
        name: "Mingau",
        species: "cat",
        adopted: false
    },
    {
        id: 4,
        name: "Café",
        species: "capybara",
        adopted: false
    }
];
// create an endpoint to see all the pets
// and create query parameters to find specific pets

app.get("/pets", (req, res)=>{
    // create query parameters

    const species = req.query.species;
    // pets_species is an array that contains all the pets from the specified species
    const pets_species = pets.filter((pet)=>{
        if (pet.species == species){
            return pet
        }
    })
    if(species){
        res.json(pets_species)
    }
    // 
    
    else{
        res.json(pets)
    }


    
})

app.get("/pets/:value", (req, res)=>{
    // get the pet all the data that matches the value offered by the user
    const value = req.params.value
    
    var requiredData = []
    for (pet of pets){
        
        const petValues = Object.values(pet);
        // petValues = [1, "Biscoito", "dog", false]
        for(var i = 0; i < petValues.length; i++){
            var petValue = String(petValues[i]);

            if(petValue == value){
                requiredData.push(pet)

            }  
        }   
       
    }

        if(requiredData.length > 0){
            res.json(requiredData)
        }else{res.status(404).json({error: "value not found"})}
        
    



});

app.get("/pets/:id/adopt", (req, res)=>{

        const id = req.params.id;

        // check if the pet is already adopted

        for(pet of pets){
            if (!pet.adopted){
                pet.adopted = true;
                res.send(`You adopted ${pet.name}`)
                res.json(pet)
            }else{
                res.send(`${pet.name} has already been adopted`)
            }
        }

    
})


app.listen(port, ()=>{
    console.log("done")
})