const mongoose = require('mongoose');
const Job = require('./models/Job.models');
const { setTimeout } = require('timers/promises'); 
const dns   = require('dns');

process.loadEnvFile();

dns.setServers(['8.8.8.8', '1.1.1.1']);
async function performAction(){
    try {
            const job = await Job.findOneAndUpdate(
            { status: 'registered' },
            { $set: { status: 'working' } }, // Mark it as working immediately
            { new : 'true' }
        );
    if(!job){
        console.log('No pending jobs found.');
        return;
    }
    console.log('Started working');

    await setTimeout(1000);
    job.status = 'completed';
    const savedJob = await job.save();
    console.log(`Work completed successfully for job ID: ${savedJob._id}`);

    } catch (error) {
        console.log(error);
    }finally{
        await setTimeout(1000);
        performAction();
    }
}
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('Connected to DB');
    performAction();
})
