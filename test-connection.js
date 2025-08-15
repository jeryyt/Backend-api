const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 Testing MongoDB Connection...');
console.log('Connection String:', process.env.MONGODB_URI);

async function testConnection() {
    try {
        console.log('⏳ Attempting to connect...');
        
        const connection = await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000, // 5 second timeout
            socketTimeoutMS: 5000
        });
        
        console.log('✅ Connected to MongoDB successfully!');
        console.log('Database:', connection.connection.db.databaseName);
        console.log('Host:', connection.connection.host);
        
        // Test a simple operation
        const collections = await connection.connection.db.listCollections().toArray();
        console.log('📚 Collections found:', collections.length);
        
        await mongoose.disconnect();
        console.log('🔌 Disconnected successfully');
        
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        
        if (error.name === 'MongooseServerSelectionError') {
            console.log('\n🔍 This usually means:');
            console.log('1. IP address not whitelisted');
            console.log('2. Wrong username/password');
            console.log('3. Network connectivity issues');
            console.log('4. MongoDB Atlas cluster is down');
        }
    }
}

testConnection();
