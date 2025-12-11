/**
 * API Error Testing Script
 * 
 * This script tests the API error handling improvements
 * Run in browser console on the hospital frontend
 */

console.log('🧪 Starting API Error Tests...\n');

// Helper to wait
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Test 1: Check if auth token exists
async function testAuthToken() {
    console.log('\n📋 Test 1: Check Auth Token');
    const token = localStorage.getItem('authToken');
    if (token) {
        console.log('✅ Auth token found');
        console.log(`   Token (first 20 chars): ${token.substring(0, 20)}...`);
    } else {
        console.log('⚠️  No auth token found - user is not logged in');
    }
    return !!token;
}

// Test 2: Test doctor fetch (should work if Public permissions are set)
async function testDoctorFetch() {
    console.log('\n📋 Test 2: Fetch Doctor List');
    try {
        const response = await fetch('http://127.0.0.1:1337/api/doctors?pagination[limit]=1');
        const data = await response.json();

        if (response.ok) {
            console.log('✅ Doctor fetch successful');
            console.log(`   Found ${data.data.length} doctor(s)`);
        } else {
            console.log('❌ Doctor fetch failed');
            console.log(`   Status: ${response.status} ${response.statusText}`);
            console.log(`   Error: ${data.error?.message || 'Unknown error'}`);

            if (response.status === 403) {
                console.log('   💡 Fix: Enable Doctor find/findOne in Strapi Public role');
            }
        }
    } catch (error) {
        console.log('❌ Network error');
        console.log(`   Error: ${error.message}`);
        console.log('   💡 Fix: Make sure backend is running on http://localhost:1337');
    }
}

// Test 3: Test doctor detail fetch
async function testDoctorDetail(doctorId = 1) {
    console.log(`\n📋 Test 3: Fetch Doctor Detail (ID: ${doctorId})`);
    try {
        const response = await fetch(`http://127.0.0.1:1337/api/doctors/${doctorId}?populate=*`);
        const data = await response.json();

        if (response.ok) {
            console.log('✅ Doctor detail fetch successful');
            console.log(`   Doctor: ${data.data.attributes.name}`);
        } else {
            console.log('❌ Doctor detail fetch failed');
            console.log(`   Status: ${response.status} ${response.statusText}`);
            console.log(`   Error: ${data.error?.message || 'Unknown error'}`);

            if (response.status === 404) {
                console.log(`   💡 Doctor ID ${doctorId} doesn't exist`);
            } else if (response.status === 403) {
                console.log('   💡 Fix: Enable Doctor findOne in Strapi Public role');
            }
        }
    } catch (error) {
        console.log('❌ Network error');
        console.log(`   Error: ${error.message}`);
    }
}

// Test 4: Test authenticated endpoint (requires login)
async function testAuthenticatedEndpoint() {
    console.log('\n📋 Test 4: Test Authenticated Endpoint (/users/me)');
    const token = localStorage.getItem('authToken');

    if (!token) {
        console.log('⚠️  Skipped - No auth token (user not logged in)');
        return;
    }

    try {
        const response = await fetch('http://127.0.0.1:1337/api/users/me', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const data = await response.json();

        if (response.ok) {
            console.log('✅ Authenticated request successful');
            console.log(`   User: ${data.username} (${data.email})`);
        } else {
            console.log('❌ Authenticated request failed');
            console.log(`   Status: ${response.status} ${response.statusText}`);
            console.log(`   Error: ${data.error?.message || 'Unknown error'}`);

            if (response.status === 401) {
                console.log('   💡 Token is invalid or expired - try logging in again');
            } else if (response.status === 403) {
                console.log('   💡 Fix: Enable User me in Strapi Authenticated role');
            }
        }
    } catch (error) {
        console.log('❌ Network error');
        console.log(`   Error: ${error.message}`);
    }
}

// Test 5: Test patient creation (requires auth + permissions)
async function testPatientCreation() {
    console.log('\n📋 Test 5: Test Patient Creation Permission');
    const token = localStorage.getItem('authToken');

    if (!token) {
        console.log('⚠️  Skipped - No auth token (user not logged in)');
        console.log('   💡 Login first to test this endpoint');
        return;
    }

    try {
        // Try to create a test patient (will fail if permissions not set)
        const testPatient = {
            data: {
                name: "API Test Patient",
                mail: `test-${Date.now()}@example.com`,
                phone: "1234567890",
                password: "Test123!",
                publishedAt: new Date()
            }
        };

        const response = await fetch('http://127.0.0.1:1337/api/patients', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(testPatient)
        });
        const data = await response.json();

        if (response.ok) {
            console.log('✅ Patient creation successful');
            console.log(`   Created patient ID: ${data.data.id}`);
            console.log('   ⚠️  Note: This created a real test patient in the database');
        } else {
            console.log('❌ Patient creation failed');
            console.log(`   Status: ${response.status} ${response.statusText}`);
            console.log(`   Error: ${data.error?.message || 'Unknown error'}`);

            if (response.status === 403) {
                console.log('   💡 Fix: Enable Patient create in Strapi Authenticated role');
                console.log('   📍 Go to: http://localhost:1337/admin/settings/roles');
            }
        }
    } catch (error) {
        console.log('❌ Network error');
        console.log(`   Error: ${error.message}`);
    }
}

// Test 6: Check backend connectivity
async function testBackendConnectivity() {
    console.log('\n📋 Test 6: Check Backend Connectivity');
    try {
        const response = await fetch('http://127.0.0.1:1337/admin');
        if (response.ok || response.status === 200 || response.status === 301) {
            console.log('✅ Backend is running and accessible');
            console.log(`   Strapi Admin: http://localhost:1337/admin`);
        } else {
            console.log('⚠️  Backend responded but with unexpected status');
            console.log(`   Status: ${response.status}`);
        }
    } catch (error) {
        console.log('❌ Cannot connect to backend');
        console.log(`   Error: ${error.message}`);
        console.log('   💡 Fix: Start backend with: cd my_back && npm run develop');
    }
}

// Run all tests
async function runAllTests() {
    console.log('═══════════════════════════════════════════════');
    console.log('🧪 API ERROR HANDLING TEST SUITE');
    console.log('═══════════════════════════════════════════════');

    await testBackendConnectivity();
    await wait(500);

    await testAuthToken();
    await wait(500);

    await testDoctorFetch();
    await wait(500);

    await testDoctorDetail();
    await wait(500);

    await testAuthenticatedEndpoint();
    await wait(500);

    await testPatientCreation();

    console.log('\n═══════════════════════════════════════════════');
    console.log('✅ Test Suite Complete');
    console.log('═══════════════════════════════════════════════');
    console.log('\n📝 Next Steps:');
    console.log('   1. If any tests failed with 403, check Strapi permissions');
    console.log('   2. Go to: http://localhost:1337/admin/settings/roles');
    console.log('   3. Configure Public and Authenticated roles');
    console.log('   4. See FIX_403_ERROR.md for detailed setup guide');
}

// Export test functions for individual testing
window.apiTests = {
    runAll: runAllTests,
    testBackend: testBackendConnectivity,
    testAuth: testAuthToken,
    testDoctors: testDoctorFetch,
    testDoctorDetail: testDoctorDetail,
    testAuthEndpoint: testAuthenticatedEndpoint,
    testPatientCreate: testPatientCreation
};

console.log('\n💡 Usage:');
console.log('   - Run all tests: apiTests.runAll()');
console.log('   - Test backend: apiTests.testBackend()');
console.log('   - Test doctors: apiTests.testDoctors()');
console.log('   - Test auth: apiTests.testAuth()');
console.log('\n▶️  Running all tests automatically in 2 seconds...\n');

// Auto-run after 2 seconds
setTimeout(runAllTests, 2000);
