// Quick Permission Fix Script
// This will show you exactly what permissions are missing

const axios = require('axios');

const STRAPI_URL = 'http://127.0.0.1:1337/api';

async function testPermissions() {
    console.log('\n🔍 Testing Strapi Permissions...\n');

    const tests = [
        { name: 'Get Doctors (Public)', endpoint: '/doctors?pagination[limit]=1', needsAuth: false },
        { name: 'Get Departments (Public)', endpoint: '/departments?pagination[limit]=1', needsAuth: false },
    ];

    for (const test of tests) {
        try {
            const response = await axios.get(`${STRAPI_URL}${test.endpoint}`);
            console.log(`✅ ${test.name}: PASSED`);
        } catch (error) {
            if (error.response?.status === 403) {
                console.log(`❌ ${test.name}: FAILED - 403 Forbidden`);
                console.log(`   → Missing permission for this endpoint`);
            } else {
                console.log(`❌ ${test.name}: FAILED - ${error.message}`);
            }
        }
    }

    console.log('\n📋 REQUIRED PERMISSIONS:\n');
    console.log('PUBLIC ROLE:');
    console.log('  ✅ doctor → find');
    console.log('  ✅ doctor → findOne');
    console.log('  ✅ department → find');
    console.log('  ✅ department → findOne');
    console.log('  ✅ auth → register\n');

    console.log('AUTHENTICATED ROLE:');
    console.log('  ✅ user → me (CRITICAL!)');
    console.log('  ✅ patient → create (CRITICAL!)');
    console.log('  ✅ patient → find');
    console.log('  ✅ patient → findOne');
    console.log('  ✅ appointment → create (CRITICAL!)');
    console.log('  ✅ appointment → find');
    console.log('  ✅ appointment → update');
    console.log('  ✅ doctor → create');
    console.log('  ✅ All Public permissions\n');

    console.log('\n🔧 TO FIX:\n');
    console.log('1. Open: http://localhost:1337/admin');
    console.log('2. Go to: Settings → Roles');
    console.log('3. Configure Public and Authenticated roles');
    console.log('4. Check ALL boxes listed above');
    console.log('5. Click SAVE for each role\n');
}

testPermissions().catch(console.error);
