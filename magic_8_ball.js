// Build an Express API that answers a question with a random response.
// Introduction to query parameters
const express = require("express");
const app = express();
const port = 3000
const arrayofRandomAnswers = [
    "Absolutely.",
    "Definitely not.",
    "Ask again later.",
    "Signs point to yes.",
    "Very unlikely.",
    "I wouldn't count on it.",
    "The universe says yes.",
    "The universe says: nope."]

    const arrayofRandomAnswersFunny = [
     "Absolutely. Even your Wi-Fi believes in you.",
    "No. And honestly, I'm concerned you had to ask.",
    "Ask again after you touch some grass.",
    "The universe has seen your browser history and refuses to answer.",
    "Probably. But don't quote me on that.",
    "My sources say: bro, what?",
    "Yes. Against all odds.",
    "No. Next question.",
    "The stars are aligned. Unfortunately, they're laughing at you.",
    "I would tell you, but I don't want to be responsible for what happens next.",
    "Definitely. What could possibly go wrong?",
    "The answer is yes, but your future self is already regretting it.",
    "Error 404: Destiny not found.",
    "Please restart the universe and try again.",
    "The Magic 8-Ball needs a coffee first.",
    "Consult your mom.",
    "Even ChatGPT doesn't know what you're doing.",
    "Signs point to: absolutely not.",
    "Your question has been forwarded to management.",
    "The universe is typing...",
    "I asked the universe. It left me on read.",
    "Maybe. Roll a D20 and pretend that's science.",
    "Yes, but only if Mercury stops doing whatever Mercury does.",
    "No idea. Have you tried turning your life off and on again?",
    "The prophecy says yes. The terms and conditions say otherwise.",
    "Your future looks bright. Your decision-making does not.",
    "This answer is classified.",
    "Ask again when you have better Wi-Fi.",
    "I could answer, but where's the fun in that?",
    "The answer lies within you. Unfortunately, you seem to have misplaced it."
]
function randomNumber(min, max){
        return Math.floor(Math.random() * (max - min)) + min
    }

app.get("/magic", (req, res) => {
    const randomQuestion = req.query.question;
    const randomStyle = req.query.style;

    // if randomQuestion is not declared by the user, throw an error
    
    // if (Object.keys(req.query) == 0){
    //     return res.status(400).json({error: "Question field is empty"})
    // }

    if (!randomQuestion){
        return res.status(400).json({error: "Question field is empty"})
    }

    if (randomStyle == "funny"){
        return res.json({
        question: randomQuestion,
        answer: arrayofRandomAnswersFunny[randomNumber(0, arrayofRandomAnswers.length)]
    })
    }
    
    res.json({
        question: randomQuestion,
        answer: arrayofRandomAnswers[randomNumber(0, arrayofRandomAnswers.length)]
    })
});

app.listen(port, ()=>{
    console.log(`Server running on port ${port}`)
})