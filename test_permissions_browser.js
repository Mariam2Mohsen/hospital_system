/**
 * Quick Permission Test - Run in Browser Console
 * 
 * Copy and paste this entire script into your browser console (F12)
 * while on http://localhost:5173
 */

console.log('═══════════════════════════════════════════════');
console.log('🔍 STRAPI PERMISSION CHECKER');
console.log('═══════════════════════════════════════════════\n');

async function checkPermissions() {
    const STRAPI_URL = 'http://127.0.0.1:1337/api';
    const token = localStorage.getItem('authToken');

    // Test 1: Check Auth Status
    console.log('1️⃣ Authentication Status:');
    if (token) {
        console.log('   ✅ Logged in - Token found');
        console.log(`   Token: ${token.substring(0, 20)}...`);
    } else {
        console.log('   ❌ Not logged in - No token found');
        console.log('   💡 Please login first!\n');
        return;
    }
    console.log('');

    // Test 2: Check Doctor Access (Public)
    console.log('2️⃣ Testing Doctor List (Public permission):');
    try {
        const res = await fetch(`${STRAPI_URL}/doctors?pagination[limit]=1`);
        if (res.ok) {
            console.log('   ✅ PASS - Can fetch doctors');
        } else {
            console.log(`   ❌ FAIL - Status ${res.status}`);
            const data = await res.json();
            console.log(`   Error: ${data.error?.message}`);
        }
    } catch (err) {
        console.log('   ❌ FAIL - Network error');
        console.log(`   Error: ${err.message}`);
    }
    console.log('');

    // Test 3: Check User/Me (Authenticated)  
    console.log('3️⃣ Testing User Profile (/users/me):');
    try {
        const res = await fetch(`${STRAPI_URL}/users/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
            const data = await res.json();
            console.log('   ✅ PASS - User.me permission enabled');
            console.log(`   User: ${data.username} (${data.email})`);
        } else {
            console.log(`   ❌ FAIL - Status ${res.status}`);
            console.log('   💡 Enable: User → me in Authenticated role');
        }
    } catch (err) {
        console.log('   ❌ FAIL - Error:', err.message);
    }
    console.log('');

    // Test 4: Check Patient Create Permission
    console.log('4️⃣ Testing Patient Create Permission:');
    try {
        const testPatient = {
            data: {
                name: "Permission Test",
                mail: `test-${Date.now()}@test.com`,
                phone: "0000000000",
                password: "Test123!",
                publishedAt: new Date()
            }
        };

        const res = await fetch(`${STRAPI_URL}/patients`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(testPatient)
        });

        if (res.ok) {
            const data = await res.json();
            console.log('   ✅ PASS - Patient.create permission enabled');
            console.log(`   Created test patient ID: ${data.data.id}`);
            console.log('   ⚠️  Note: This created a test record in database');
        } else if (res.status === 403) {
            console.log('   ❌ FAIL - 403 FORBIDDEN');
            console.log('   🚨 THIS IS YOUR PROBLEM!');
            console.log('   💡 FIX: Enable Patient → create in Authenticated role');
            console.log('   📍 Go to: http://localhost:1337/admin/settings/roles');
        } else {
            console.log(`   ❌ FAIL - Status ${res.status}`);
            const data = await res.json();
            console.log(`   Error: ${data.error?.message}`);
        }
    } catch (err) {
        console.log('   ❌ FAIL - Error:', err.message);
    }
    console.log('');

    // Test 5: Check Appointment Create Permission
    console.log('5️⃣ Testing Appointment Create Permission:');
    try {
        const testAppointment = {
            data: {
                appointmentDate: new Date().toISOString(),
                ReasonForVisit: "Permission test",
                statusStatement: "Pending",
                publishedAt: new Date()
            }
        };

        const res = await fetch(`${STRAPI_URL}/appointments`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(testAppointment)
        });

        if (res.ok) {
            const data = await res.json();
            console.log('   ✅ PASS - Appointment.create permission enabled');
            console.log(`   Created test appointment ID: ${data.data.id}`);
            console.log('   ⚠️  Note: This created a test record in database');
        } else if (res.status === 403) {
            console.log('   ❌ FAIL - 403 FORBIDDEN');
            console.log('   🚨 THIS IS YOUR PROBLEM!');
            console.log('   💡 FIX: Enable Appointment → create in Authenticated role');
            console.log('   📍 Go to: http://localhost:1337/admin/settings/roles');
        } else {
            console.log(`   ❌ FAIL - Status ${res.status}`);
            const data = await res.json();
            console.log(`   Error: ${data.error?.message}`);
        }
    } catch (err) {
        console.log('   ❌ FAIL - Error:', err.message);
    }
    console.log('');

    // Summary
    console.log('═══════════════════════════════════════════════');
    console.log('📋 SUMMARY & NEXT STEPS:');
    console.log('═══════════════════════════════════════════════');
    console.log('\nIf Tests 4 or 5 FAILED with 403:\n');
    console.log('1. Open: http://localhost:1337/admin');
    console.log('2. Login to Strapi Admin');
    console.log('3. Go to: Settings → Roles → Authenticated');
    console.log('4. Enable these permissions:');
    console.log('   ✅ Patient → create');
    console.log('   ✅ Appointment → create');
    console.log('5. Click SAVE (top right)');
    console.log('6. Try booking again!\n');
    console.log('See IMMEDIATE_FIX_403.md for detailed instructions.\n');
}

// Run the tests
checkPermissions().catch(err => {
    console.error('Error running tests:', err);
});
