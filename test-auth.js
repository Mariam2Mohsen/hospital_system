// Test script to verify authentication and API functionality
// Run this with: node test-auth.js

const axios = require('axios');

const STRAPI_URL = 'http://127.0.0.1:1337/api';
const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
};

let testResults = {
    passed: 0,
    failed: 0,
    tests: [],
};

function log(message, color = colors.reset) {
    console.log(`${color}${message}${colors.reset}`);
}

function logTest(name, passed, message = '') {
    const status = passed ? '✅ PASS' : '❌ FAIL';
    const color = passed ? colors.green : colors.red;
    log(`${status} - ${name}`, color);
    if (message) log(`   ${message}`, colors.cyan);

    testResults.tests.push({ name, passed, message });
    if (passed) testResults.passed++;
    else testResults.failed++;
}

async function testBackendConnection() {
    log('\n📡 Testing Backend Connection...', colors.blue);
    try {
        const response = await axios.get(`${STRAPI_URL}/doctors?pagination[limit]=1`);
        logTest('Backend Connection', response.status === 200, 'Strapi is running');
        return true;
    } catch (error) {
        logTest('Backend Connection', false, 'Strapi is not running or not accessible');
        return false;
    }
}

async function testPublicPermissions() {
    log('\n🔓 Testing Public Permissions...', colors.blue);

    // Test 1: Can access doctors list (Public)
    try {
        const response = await axios.get(`${STRAPI_URL}/doctors?pagination[limit]=1`);
        logTest('Public - List Doctors', response.status === 200);
    } catch (error) {
        logTest('Public - List Doctors', false, error.response?.status || error.message);
    }

    // Test 2: Can access departments (Public)
    try {
        const response = await axios.get(`${STRAPI_URL}/departments?pagination[limit]=1`);
        logTest('Public - List Departments', response.status === 200);
    } catch (error) {
        logTest('Public - List Departments', false, error.response?.status || error.message);
    }
}

async function testRegistration() {
    log('\n📝 Testing User Registration...', colors.blue);

    const timestamp = Date.now();
    const testUser = {
        username: `testuser${timestamp}`,
        email: `test${timestamp}@example.com`,
        password: 'Test1234!',
    };

    try {
        const response = await axios.post(`${STRAPI_URL}/auth/local/register`, testUser);

        if (response.data.jwt && response.data.user) {
            logTest('User Registration', true, `User created: ${response.data.user.username}`);
            return response.data;
        } else {
            logTest('User Registration', false, 'No JWT or user returned');
            return null;
        }
    } catch (error) {
        const status = error.response?.status;
        const message = error.response?.data?.error?.message || error.message;

        if (status === 403) {
            logTest('User Registration', false, '403 Forbidden - Check Public role has "register" permission');
        } else {
            logTest('User Registration', false, `${status}: ${message}`);
        }
        return null;
    }
}

async function testLogin(credentials) {
    log('\n🔐 Testing User Login...', colors.blue);

    try {
        const response = await axios.post(`${STRAPI_URL}/auth/local`, {
            identifier: credentials.email,
            password: credentials.password,
        });

        if (response.data.jwt && response.data.user) {
            logTest('User Login', true, `Logged in as: ${response.data.user.username}`);
            return response.data.jwt;
        } else {
            logTest('User Login', false, 'No JWT returned');
            return null;
        }
    } catch (error) {
        const message = error.response?.data?.error?.message || error.message;
        logTest('User Login', false, message);
        return null;
    }
}

async function testAuthenticatedEndpoints(jwt) {
    log('\n🔑 Testing Authenticated Endpoints...', colors.blue);

    const headers = {
        Authorization: `Bearer ${jwt}`,
    };

    // Test 1: /users/me
    try {
        const response = await axios.get(`${STRAPI_URL}/users/me?populate=*`, { headers });
        logTest('GET /users/me', response.status === 200, `User ID: ${response.data.id}`);
    } catch (error) {
        const status = error.response?.status;
        if (status === 403) {
            logTest('GET /users/me', false, '403 Forbidden - Check Authenticated role has "me" permission');
        } else {
            logTest('GET /users/me', false, error.message);
        }
    }

    // Test 2: Create Patient
    try {
        const patientPayload = {
            data: {
                name: 'Test Patient',
                mail: `patient${Date.now()}@test.com`,
                phone: '1234567890',
                password: 'TestPass123!',
            },
        };

        const response = await axios.post(`${STRAPI_URL}/patients`, patientPayload, { headers });
        logTest('POST /patients', response.status === 200, `Patient created: ${response.data.data.id}`);
    } catch (error) {
        const status = error.response?.status;
        if (status === 403) {
            logTest('POST /patients', false, '403 Forbidden - Check Authenticated role has "create" permission for Patient');
        } else {
            logTest('POST /patients', false, error.message);
        }
    }

    // Test 3: Create Doctor
    try {
        const doctorPayload = {
            data: {
                name: 'Dr. Test',
                mail: `doctor${Date.now()}@test.com`,
                specialty: 'general',
                credential: 'MBBS',
            },
        };

        const response = await axios.post(`${STRAPI_URL}/doctors`, doctorPayload, { headers });
        logTest('POST /doctors', response.status === 200, `Doctor created: ${response.data.data.id}`);
    } catch (error) {
        const status = error.response?.status;
        if (status === 403) {
            logTest('POST /doctors', false, '403 Forbidden - Check Authenticated role has "create" permission for Doctor');
        } else {
            logTest('POST /doctors', false, error.message);
        }
    }
}

async function runAllTests() {
    log('='.repeat(60), colors.yellow);
    log('🧪 Hospital System - Authentication & API Tests', colors.yellow);
    log('='.repeat(60), colors.yellow);

    // Test 1: Backend Connection
    const backendOk = await testBackendConnection();
    if (!backendOk) {
        log('\n⚠️  Backend is not running. Please start Strapi:', colors.yellow);
        log('   cd my_back && npm run develop', colors.cyan);
        return;
    }

    // Test 2: Public Permissions
    await testPublicPermissions();

    // Test 3: Registration
    const registrationData = await testRegistration();

    // Test 4: Login
    let jwt = null;
    if (registrationData) {
        jwt = await testLogin({
            email: registrationData.user.email,
            password: 'Test1234!',
        });
    }

    // Test 5: Authenticated Endpoints
    if (jwt) {
        await testAuthenticatedEndpoints(jwt);
    } else {
        log('\n⏭️  Skipping authenticated tests (no JWT token)', colors.yellow);
    }

    // Summary
    log('\n' + '='.repeat(60), colors.yellow);
    log('📊 Test Summary', colors.yellow);
    log('='.repeat(60), colors.yellow);
    log(`Total Tests: ${testResults.passed + testResults.failed}`);
    log(`✅ Passed: ${testResults.passed}`, colors.green);
    log(`❌ Failed: ${testResults.failed}`, colors.red);

    if (testResults.failed > 0) {
        log('\n❗ Failed Tests:', colors.red);
        testResults.tests
            .filter(t => !t.passed)
            .forEach(t => log(`   - ${t.name}: ${t.message}`, colors.red));

        log('\n📚 Troubleshooting Guide:', colors.yellow);
        log('   1. Check Strapi permissions in Admin Panel', colors.cyan);
        log('      Settings > Roles > Public & Authenticated', colors.cyan);
        log('   2. Review PERMISSIONS_SETUP.md for detailed setup', colors.cyan);
        log('   3. Ensure backend is running: cd my_back && npm run develop', colors.cyan);
    } else {
        log('\n🎉 All tests passed! Your system is ready.', colors.green);
    }

    log('');
}

// Run tests
runAllTests().catch(error => {
    log(`\n❌ Test runner error: ${error.message}`, colors.red);
    process.exit(1);
});
