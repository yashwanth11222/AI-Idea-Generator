const express = require('express');
const { generateIdea } = require('../controller/IdeaController');
const router = express.Router();

router.post('/generateIdea', generateIdea);

module.exports = router;
