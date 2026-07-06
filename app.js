const express = require('express');
const app = express();
const Job = require('./models/Job.models'); 
const mongoose = require('mongoose');
const dns   = require('dns');

process.loadEnvFile();

dns.setServers(['8.8.8.8', '1.1.1.1']);
app.use(express.json())
app.post('/create',async(req,res,next)=>{
    const newJob = new Job({
        work : req.body.work,
    });
    const job  = await newJob.save();
    res.status(200).json({
        message : 'The message was registered successfully',
        job : job
    })
})
mongoose.connect(process.env.MONGO_URI)
app.listen(3000,()=>{
    console.log("I am listening at http://localhost:3000");
})
