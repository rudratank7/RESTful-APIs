const mongoose = require('mongoose');
const {connection_Url} = require('../config/keys');

const connectMongodb = async() => {
    try {
        await mongoose.connect(connection_Url);
        console.log('Database connection successfull');
    }catch(error){
        console.log(error.message);
    } 
};

module.exports = connectMongodb;