require('dotenv').config();
const connectDB = require('./config/db');

async function runTest() {
    console.log('Testing DB connection...');
    await connectDB();
    console.log('Test complete. Exiting...');
    process.exit(0);
}

runTest();
