const mongoose = require('mongoose');

const connectDB = async(req,res)=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log('Mongo connected!!!');
    }
    catch(error){
        console.log(error.message);
    }
}

module.exports = connectDB;
