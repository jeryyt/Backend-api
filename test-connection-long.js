const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 Testing MongoDB Connection with Longer Timeout...');
console.log('Connection String:', process.env.MONGODB_URI);

async function testConnection() {
    try {
        console.log('⏳ Attempting to connect with 30 second timeout...');
        
        const connection = await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 30000, // 30 second timeout
            socketTimeoutMS: 30000,
            connectTimeoutMS: 30000
        });
        
        console.log('✅ Connected to MongoDB successfully!');
        console.log('Database:', connection.connection.db.databaseName);
        console.log('Host:', connection.connection.host);
        
        await mongoose.disconnect();
        console.log('🔌 Disconnected successfully');
        
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        console.error('Error details:', error);
    }
}

testConnection();
