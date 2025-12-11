const axios = require('axios');

const API_URL = 'http://127.0.0.1:1337/api';

async function verifySchemaFix() {
    try {
        console.log('🔍 Verifying appointment schema fix...\n');

        // Step 1: Check content-type schema
        console.log('📋 Step 1: Fetching appointment content-type schema...');
        const contentTypeResponse = await axios.get(`${API_URL}/content-type-builder/content-types/api::appointment.appointment`);

        const attributes = contentTypeResponse.data?.data?.schema?.attributes;
        if (attributes) {
            console.log('✅ Schema attributes found:');
            Object.keys(attributes).forEach(key => {
                if (key.toLowerCase().includes('stat')) {
                    console.log(`   - ${key}: ${JSON.stringify(attributes[key])}`);
                }
            });
        }

        // Step 2: Try to create a test appointment with statusStatement
        console.log('\n📝 Step 2: Testing appointment creation with statusStatement...');

        const testData = {
            data: {
                appointmentDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
                ReasonForVisit: "Schema Test",
                statusStatement: "Pending"
            }
        };

        console.log('Payload:', JSON.stringify(testData, null, 2));

        try {
            const createResponse = await axios.post(`${API_URL}/appointments`, testData);
            console.log('✅ SUCCESS! Appointment created with statusStatement field');
            console.log('Response:', JSON.stringify(createResponse.data, null, 2));

            // Clean up
            const appointmentId = createResponse.data?.data?.id;
            if (appointmentId) {
                await axios.delete(`${API_URL}/appointments/${appointmentId}`);
                console.log(`\n🗑️  Test appointment ${appointmentId} deleted`);
            }
        } catch (createError) {
            console.error('❌ FAILED to create appointment');
            if (createError.response) {
                console.error('Status:', createError.response.status);
                console.error('Error:', JSON.stringify(createError.response.data, null, 2));
            } else {
                console.error('Error:', createError.message);
            }
        }

    } catch (error) {
        console.error('\n❌ Verification failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Error:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('Error:', error.message);
        }
    }
}

verifySchemaFix();
