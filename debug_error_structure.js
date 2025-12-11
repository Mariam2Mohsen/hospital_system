
const { strapi } = require('@strapi/client');
const client = strapi({ baseURL: "http://127.0.0.1:1337/api" });

async function reproduceError() {
    // 1. Create unique user
    const timestamp = Date.now();
    const user = {
        username: `user_${timestamp}`,
        email: `user_${timestamp}@test.com`,
        password: 'Password123!'
    };

    console.log("1. Registering valid user...");
    const res1 = await client.fetch('auth/local/register', {
        method: 'POST',
        body: JSON.stringify(user),
        headers: { 'Content-Type': 'application/json' }
    });
    console.log("First registration status:", res1.status);


    // 2. Try to register SAME user again to force 400
    console.log("\n2. Registering DUPLICATE user (expecting error)...");
    try {
        const res2 = await client.fetch('auth/local/register', {
            method: 'POST',
            body: JSON.stringify(user),
            headers: { 'Content-Type': 'application/json' }
        });

        // If client.fetch DOES NOT throw on 400 (it returns response), we check here
        if (!res2.ok) {
            console.log("Response not OK. Status:", res2.status);
            const json = await res2.json();
            console.log("Error JSON:", JSON.stringify(json, null, 2));
        }

    } catch (error) {
        console.log("CAUGHT ERROR OBJECT:");
        console.log("Type:", error.constructor.name);
        console.log("Message:", error.message);
        console.log("Keys:", Object.keys(error));
        if (error.response) {
            console.log("error.response:", error.response);
        }
        if (error.data) {
            console.log("error.data:", error.data);
        }
    }
}

reproduceError();
