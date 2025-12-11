
// Native fetch implementation to avoid dependency issues
const BASE_URL = "http://127.0.0.1:1337/api";

async function debugRegistration() {
    const timestamp = Date.now();
    const testUser = {
        username: `regtest_${timestamp}`,
        email: `regtest_${timestamp}@example.com`,
        password: "StrongPassword123!",
    };

    console.log("--- DEBUGGING REGISTRATION FLOW (Native Fetch) ---");
    console.log(`Attemping to register user: ${testUser.username}`);

    try {
        // 1. Register
        console.log("1. Sending POST to /auth/local/register...");
        const registerRes = await fetch(`${BASE_URL}/auth/local/register`, {
            method: 'POST',
            body: JSON.stringify(testUser),
            headers: { 'Content-Type': 'application/json' }
        });

        if (!registerRes.ok) {
            const error = await registerRes.json();
            console.error("❌ Registration Failed:", JSON.stringify(error, null, 2));
            return;
        }

        const data = await registerRes.json();
        console.log("✅ Registration Successful!");
        console.log("User ID:", data.user.id);
        console.log("JWT obtained.");

        const jwt = data.jwt;

        // 2. Test Doctor Creation
        console.log("\n--- Testing Doctor Creation (Permission Check) ---");
        const doctorPayload = {
            data: {
                name: testUser.username,
                mail: testUser.email,
                specialty: "Cardiology",
                credential: "MBBS",
                password: testUser.password,
                // image: 12, 
            }
        };

        try {
            console.log("2. Sending POST to /doctors...");
            const doctorRes = await fetch(`${BASE_URL}/doctors`, {
                method: 'POST',
                body: JSON.stringify(doctorPayload),
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${jwt}`
                }
            });

            if (!doctorRes.ok) {
                const docError = await doctorRes.json();
                console.error("❌ Doctor Creation Failed:", JSON.stringify(docError, null, 2));

                if (doctorRes.status === 403) {
                    console.error("\nCRITICAL: The 'Authenticated' role does not have permission to 'create' a Doctor.");
                    console.error("Please go to Strapi Admin -> Settings -> Roles -> Authenticated -> Doctor -> Select 'Create'.");
                }
            } else {
                const docData = await doctorRes.json();
                console.log("✅ Doctor Created Successfully!", docData.data?.id || docData.id);
            }
        } catch (err) {
            console.error("❌ Error during doctor creation request:", err);
        }

    } catch (error) {
        console.error("❌ Unexpected Error:", error);
        if (error.cause) console.error("Cause:", error.cause);
    }
}

debugRegistration();
