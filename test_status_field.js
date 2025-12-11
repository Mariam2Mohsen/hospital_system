const axios = require('axios');

const API_URL = 'http://127.0.0.1:1337/api';

async function testAppointmentCreation() {
    try {
        console.log('🔍 Testing appointment creation with statusStatement field...\n');

        const testData = {
            data: {
                appointmentDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
                ReasonForVisit: "Schema Verification Test",
                statusStatement: "Pending"
            }
        };

        console.log('📝 Payload:', JSON.stringify(testData, null, 2));

        const response = await axios.post(`${API_URL}/appointments`, testData);

        console.log('\n✅ SUCCESS! Appointment created successfully!');
        console.log('Response ID:', response.data?.data?.id);
        console.log('statusStatement value:', response.data?.data?.attributes?.statusStatement);

        // Clean up
        const appointmentId = response.data?.data?.id;
        if (appointmentId) {
            await axios.delete(`${API_URL}/appointments/${appointmentId}`);
            console.log(`\n🗑️  Test appointment ${appointmentId} deleted`);
        }

        console.log('\n✨ Schema fix verified! The statusStatement field is working correctly.');

    } catch (error) {
        console.error('\n❌ Test FAILED:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Error details:', JSON.stringify(error.response.data, null, 2));

            if (error.response.data?.error?.message?.includes('Invalid key')) {
                console.error('\n⚠️  The field name is still incorrect in the schema!');
            }
        } else {
            console.error('Error:', error.message);
        }
        process.exit(1);
    }
}

testAppointmentCreation();
