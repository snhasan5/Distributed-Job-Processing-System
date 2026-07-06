const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const jobSchema = new Schema({
    work :{
        type : String,
        required : true,
    },
    status:{
        type : String,  
        enum : ['registered', 'working', 'completed','failed'],
        default : 'registered'
    }
},{timestamps: true})

module.exports = mongoose.model('Job', jobSchema);