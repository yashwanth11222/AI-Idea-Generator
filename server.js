const express = require('express');
const app = express();
const connectDB = require('./config/db');
require('dotenv').config();
const ideaRoutes = require('./routes/ideaRoutes');

connectDB();
app.use(express.json());
app.use('/api',ideaRoutes);

app.listen(process.env.PORT, ()=>{
    console.log(`server is running on port: ${process.env.PORT}`);
});
