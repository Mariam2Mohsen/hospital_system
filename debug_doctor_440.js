
const { strapi } = require('@strapi/client');
const client = strapi({ baseURL: "http://127.0.0.1:1337/api" });

async function checkDoctor() {
    try {
        console.log("Checking Doctor ID 440...");
        // Fetch as public (no token) first? Or we should authenticate.
        // Let's rely on public or try a test token if available.
        // Actually, let's just use raw fetch to see if it exists at all.

        const res = await fetch('http://127.0.0.1:1337/api/doctors/440');
        console.log("Public Access Status:", res.status);

        if (res.ok) {
            const data = await res.json();
            console.log("Data:", JSON.stringify(data, null, 2));
        } else {
            console.log("Public Access Failed.");
        }

    } catch (err) {
        console.error("Error:", err);
    }
}

checkDoctor();
