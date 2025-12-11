// Check what's in your Strapi database
const axios = require('axios');

const API_URL = 'http://127.0.0.1:1337/api';

async function checkDatabase() {
    console.log('\n🔍 Checking your Strapi database...\n');

    try {
        // Check doctors
        console.log('📋 Checking Doctors...');
        const doctorsRes = await axios.get(`${API_URL}/doctors?populate=*`);
        const doctors = doctorsRes.data.data;

        if (doctors.length === 0) {
            console.log('❌ No doctors found in database!');
            console.log('   → You need to add doctors in Strapi Admin\n');
        } else {
            console.log(`✅ Found ${doctors.length} doctor(s):\n`);
            doctors.forEach(doc => {
                const attrs = doc.attributes || doc;
                console.log(`   ID: ${doc.id} - ${attrs.name} (${attrs.specialty})`);
            });
            console.log('');
        }

        // Check departments
        console.log('📋 Checking Departments...');
        const deptRes = await axios.get(`${API_URL}/departments`);
        const depts = deptRes.data.data;

        if (depts.length === 0) {
            console.log('❌ No departments found!');
            console.log('   → You need to add departments in Strapi Admin\n');
        } else {
            console.log(`✅ Found ${depts.length} department(s):\n`);
            depts.forEach(dept => {
                const attrs = dept.attributes || dept;
                console.log(`   ID: ${dept.id} - ${attrs.name}`);
            });
            console.log('');
        }

        console.log('✅ Database check complete!\n');

        if (doctors.length === 0) {
            console.log('🔧 TO ADD DOCTORS:');
            console.log('1. Open: http://localhost:1337/admin');
            console.log('2. Go to: Content Manager → Doctor');
            console.log('3. Click "Create new entry"');
            console.log('4. Fill in doctor details');
            console.log('5. Click Save\n');
        }

    } catch (error) {
        if (error.response && error.response.status === 403) {
            console.log('❌ 403 FORBIDDEN ERROR!\n');
            console.log('🚨 PERMISSIONS NOT CONFIGURED!\n');
            console.log('You MUST configure Strapi permissions first:\n');
            console.log('1. Open: http://localhost:1337/admin');
            console.log('2. Go to: Settings → Roles');
            console.log('3. Edit "Public" role:');
            console.log('   ✅ doctor → find');
            console.log('   ✅ doctor → findOne');
            console.log('   ✅ department → find\n');
            console.log('4. Edit "Authenticated" role:');
            console.log('   ✅ patient → create (CRITICAL!)');
            console.log('   ✅ appointment → create (CRITICAL!)');
            console.log('   ✅ user → me (CRITICAL!)');
            console.log('   ✅ All Public permissions');
            console.log('   ✅ + more (see FIX_403_ERROR.md)\n');
            console.log('5. Click SAVE for each role\n');
            console.log('📖 Full guide: See FIX_403_ERROR.md\n');
        } else {
            console.log(`❌ Error: ${error.message}\n`);
        }
    }
}

checkDatabase();
