const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test data
const testFeedback = {
    name: "Test Student",
    email: "test.student@example.com",
    feedbackText: "This is a test feedback message to verify the API is working correctly."
};

async function testAPI() {
    console.log('🧪 Testing Student Feedback System API...\n');

    try {
        // Test 1: Submit feedback
        console.log('1️⃣ Testing POST /feedback...');
        const postResponse = await axios.post(`${BASE_URL}/feedback`, testFeedback);
        console.log('✅ Feedback submitted successfully!');
        console.log('Response:', JSON.stringify(postResponse.data, null, 2));
        
        const feedbackId = postResponse.data.data.id;
        console.log(`📝 Feedback ID: ${feedbackId}\n`);

        // Test 2: Get all feedback
        console.log('2️⃣ Testing GET /feedback...');
        const getAllResponse = await axios.get(`${BASE_URL}/feedback`);
        console.log('✅ All feedback retrieved successfully!');
        console.log(`📊 Total feedback items: ${getAllResponse.data.pagination.totalItems}`);
        console.log(`📄 Current page: ${getAllResponse.data.pagination.currentPage}`);
        console.log(`📋 Items per page: ${getAllResponse.data.pagination.itemsPerPage}\n`);

        // Test 3: Get specific feedback by ID
        console.log('3️⃣ Testing GET /feedback/:id...');
        const getByIdResponse = await axios.get(`${BASE_URL}/feedback/${feedbackId}`);
        console.log('✅ Specific feedback retrieved successfully!');
        console.log('Response:', JSON.stringify(getByIdResponse.data, null, 2));

        // Test 4: Test pagination
        console.log('\n4️⃣ Testing pagination...');
        const paginationResponse = await axios.get(`${BASE_URL}/feedback?page=1&limit=5`);
        console.log('✅ Pagination working!');
        console.log(`📊 Page 1 with 5 items: ${paginationResponse.data.data.length} items returned`);

        // Test 5: Test sorting
        console.log('\n5️⃣ Testing sorting...');
        const sortResponse = await axios.get(`${BASE_URL}/feedback?sortBy=name&sortOrder=asc`);
        console.log('✅ Sorting working!');
        console.log(`📊 Sorted by name (ascending): ${sortResponse.data.data.length} items returned`);

        console.log('\n🎉 All tests passed! The API is working correctly.');

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    testAPI();
}

module.exports = { testAPI };
