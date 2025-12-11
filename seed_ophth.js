
async function seedOphthalmology() {
    try {
        console.log("Logging in...");
        const loginRes = await fetch('http://127.0.0.1:1337/api/auth/local', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                identifier: 'test.patient@hospital.com',
                password: 'Password123!'
            })
        });
        const loginData = await loginRes.json();

        if (!loginRes.ok) throw new Error("Login failed: " + JSON.stringify(loginData));
        const jwt = loginData.jwt;

        // 1. Create Department
        console.log('Creating Ophthalmology Department...');
        let deptId;

        const deptRes = await fetch('http://127.0.0.1:1337/api/departments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${jwt}`
            },
            body: JSON.stringify({
                data: {
                    name: 'Ophthalmology',
                    description: 'Eye care specialists.'
                }
            })
        });
        const deptData = await deptRes.json();

        if (deptRes.ok) {
            deptId = deptData.data.id;
        } else {
            // Maybe it exists?
            console.log("Department creation failed/exists, trying to find it.");
            const findRes = await fetch('http://127.0.0.1:1337/api/departments?filters[name][$eq]=Ophthalmology');
            const findData = await findRes.json();
            if (findData.data.length > 0) {
                deptId = findData.data[0].id;
            }
        }

        console.log('Department ID:', deptId);

        if (!deptId) throw new Error("Could not get Department ID");

        // 2. Create Doctor
        console.log('Creating Ophthalmologist...');
        const docRes = await fetch('http://127.0.0.1:1337/api/doctors', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${jwt}`
            },
            body: JSON.stringify({
                data: {
                    name: 'Dr. Eye Specialist',
                    specialty: 'Ophthalmology',
                    credential: 'MD, Ophth',
                    mail: 'eye@hospital.com',
                    password: 'Password123!',
                    image: 12,
                    department: deptId
                }
            })
        });

        const docData = await docRes.json();
        console.log('Doctor created:', docData);

    } catch (e) {
        console.error(e);
    }
}

seedOphthalmology();
