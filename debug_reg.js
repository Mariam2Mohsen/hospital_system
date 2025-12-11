
async function debugRegistration() {
    try {
        const username = `DrDebug_${Date.now()}`;
        const email = `drdebug_${Date.now()}@test.com`;
        const password = 'Password123!';

        console.log(`Registering user: ${username}`);

        // 1. Register
        const registerRes = await fetch('http://127.0.0.1:1337/api/auth/local/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const registerData = await registerRes.json();

        if (!registerRes.ok) {
            console.error('Registration failed:', JSON.stringify(registerData, null, 2));
            return;
        }

        const jwt = registerData.jwt;
        const userId = registerData.user.id;
        console.log('User registered. JWT obtained. User ID:', userId);

        // 2. Create Doctor (MINIMAL - No relations)
        console.log('Attempting to create Doctor profile (minimal)...');
        const doctorPayload = {
            data: {
                name: username,
                mail: email,
                specialty: 'cardiology',
                credential: 'MBBS',
                password: password,
                image: 12
                // No department, no user link
            }
        };

        const doctorRes = await fetch('http://127.0.0.1:1337/api/doctors', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${jwt}`
            },
            body: JSON.stringify(doctorPayload)
        });

        const doctorData = await doctorRes.json();

        if (!doctorRes.ok) {
            console.error('Doctor creation failed!');
            console.error('Status:', doctorRes.status);
            console.error('Data:', JSON.stringify(doctorData, null, 2));
            return;
        }

        const doctorId = doctorData.data.id;
        console.log('Doctor created successfully! ID:', doctorId);

        // 3. Link User to Doctor
        console.log('Attempting to link User to Doctor...');
        const linkRes = await fetch(`http://127.0.0.1:1337/api/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${jwt}`
            },
            body: JSON.stringify({ doctor: doctorId })
        });

        const linkData = await linkRes.json();

        if (linkRes.ok) {
            console.log('User linked successfully!', linkData);
        } else {
            console.error('User linking failed!');
            console.error('Status:', linkRes.status);
            console.error('Data:', JSON.stringify(updatedUserData, null, 2));
        }

        // 4. Link Department to Doctor
        const departmentId = 4; // Hardcoded for test
        console.log('Attempting to link Department to Doctor...');

        const docUpdateRes = await fetch(`http://127.0.0.1:1337/api/doctors/${doctorId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${jwt}`
            },
            body: JSON.stringify({
                data: {
                    department: departmentId
                }
            })
        });

        const docUpdateData = await docUpdateRes.json();

        if (docUpdateRes.ok) {
            console.log('Department linked successfully!', docUpdateData);
        } else {
            console.error('Department linking failed!');
            console.error('Status:', docUpdateRes.status);
            console.error('Data:', JSON.stringify(docUpdateData, null, 2));
        }

    } catch (error) {
        console.error('Error occurred:', error);
    }
}

debugRegistration();
