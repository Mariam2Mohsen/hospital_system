/**
 * Check Strapi Permissions Script
 * Run this with: node check_permissions.js
 * 
 * This will check if the required permissions are enabled in Strapi
 */

const axios = require('axios');

const STRAPI_URL = 'http://127.0.0.1:1337';

async function checkPermissions() {
    console.log('🔍 Checking Strapi Permissions...\n');

    try {
        // Check if Strapi is running
        console.log('1️⃣ Checking if Strapi is running...');
        try {
            await axios.get(`${STRAPI_URL}/admin`);
            console.log('   ✅ Strapi is running\n');
        } catch (err) {
            console.log('   ❌ Strapi is NOT running');
            console.log('   💡 Start it with: cd my_back && npm run develop\n');
            return;
        }

        // Try to access doctors (Public permission)
        console.log('2️⃣ Checking Public role (Doctor access)...');
        try {
            const response = await axios.get(`${STRAPI_URL}/api/doctors?pagination[limit]=1`);
            console.log('   ✅ Public can access doctors (find permission is enabled)\n');
        } catch (err) {
            if (err.response?.status === 403) {
                console.log('   ❌ Public CANNOT access doctors');
                console.log('   💡 Enable: Settings → Roles → Public → Doctor → find & findOne\n');
            } else {
                console.log('   ⚠️  Unexpected error:', err.message, '\n');
            }
        }

        // Check authenticated permissions (requires a valid token)
        console.log('3️⃣ Checking Authenticated role...');
        console.log('   ℹ️  To test this, you need to login first and get a token');
        console.log('   ℹ️  For now, please manually verify in Strapi Admin:\n');

        console.log('   📋 Required Authenticated Permissions:');
        console.log('      ✅ Patient → create');
        console.log('      ✅ Patient → find');
        console.log('      ✅ Patient → findOne');
        console.log('      ✅ Appointment → create');
        console.log('      ✅ Appointment → find');
        console.log('      ✅ Appointment → findOne');
        console.log('      ✅ Appointment → update');
        console.log('      ✅ User → me\n');

        console.log('═══════════════════════════════════════════════');
        console.log('📍 NEXT STEPS:');
        console.log('═══════════════════════════════════════════════');
        console.log('1. Open Strapi Admin: http://localhost:1337/admin');
        console.log('2. Go to: Settings (⚙️) → Roles → Authenticated');
        console.log('3. Enable all permissions listed above');
        console.log('4. Click SAVE (top right - IMPORTANT!)');
        console.log('5. Try booking again\n');

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

checkPermissions();
