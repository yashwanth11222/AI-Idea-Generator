const {Schema, model} = require('mongoose');

const IdeaSchema = new Schema({
    prompt : String,
    aiResponse: String,
    category: String
})

module.exports = model('Ideas', IdeaSchema);
