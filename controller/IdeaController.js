const Ideas = require('../Model/Idea');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEN_AI_API);

async function generateIdea(req,res) {
    const {prompt,category} = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-flash-lite-latest" });
    const result = await model.generateContent(prompt);

    const responseText = result.response.text();
    const newIdea =  await Ideas.create({prompt,aiResponse:responseText,category});

    try {
        const structuredData = JSON.parse(responseText);
        res.json(structuredData);
    } catch (e) {

        res.json({ rawText: responseText });
    }

}

// async function list() {
//   const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${genAI.apiKey}`);
//   const data = await response.json();
//   console.log(data);
// }
// list();

module.exports = {generateIdea};
