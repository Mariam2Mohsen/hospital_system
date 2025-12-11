
async function checkApi() {
    console.log("Checking API permissions...");

    // 1. Check Public Access
    try {
        const publicRes = await fetch('http://127.0.0.1:1337/api/doctors');
        console.log(`Public Access: ${publicRes.status} ${publicRes.statusText}`);
        if (!publicRes.ok) {
            const err = await publicRes.json();
            console.log('Public Error:', JSON.stringify(err));
        } else {
            const data = await publicRes.json();
            console.log(`Public Data count: ${data.data.length}`);
        }
    } catch (e) {
        console.error("Public Fetch Failed:", e.message);
    }

    // 2. Check Authenticated Access (Register new user to be sure)
    try {
        const regRes = await fetch('http://127.0.0.1:1337/api/auth/local/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'checker_' + Date.now(),
                email: `checker_${Date.now()}@test.com`,
                password: 'Password123!'
            })
        });
        const regData = await regRes.json();
        const jwt = regData.jwt;

        if (jwt) {
            console.log("Registered new user. Checking Authenticated Access...");
            const authRes = await fetch('http://127.0.0.1:1337/api/doctors', {
                headers: { Authorization: `Bearer ${jwt}` }
            });
            console.log(`Authenticated Access: ${authRes.status} ${authRes.statusText}`);
            if (!authRes.ok) {
                const err = await authRes.json();
                console.log('Auth Error:', JSON.stringify(err));
            } else {
                const data = await authRes.json();
                console.log(`Auth Data count: ${data.data.length}`);
            }
        } else {
            console.log("Registration failed, skipping Auth check:", regData);
        }

    } catch (e) {
        console.error("Auth Check Failed:", e.message);
    }
}

checkApi();
