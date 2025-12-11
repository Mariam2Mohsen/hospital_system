// Native fetch is available in Node.js 18+
// Or better, just use native fetch if node 18+

const BASE_URL = "http://127.0.0.1:1337/api";

async function checkDoctors() {
    try {
        console.log("Fetching doctors from Public API...");
        const res = await fetch(`${BASE_URL}/doctors?populate=*`, {
            method: 'GET'
        });

        if (!res.ok) {
            console.error(`Failed to fetch doctors: ${res.status} ${res.statusText}`);
            const text = await res.text();
            console.error(`Response body: ${text}`);
            return;
        }

        const data = await res.json();
        const doctors = data.data;

        console.log(`Found ${doctors.length} doctors.`);

        doctors.forEach(doc => {
            const attrs = doc.attributes || doc;
            const img = attrs.image?.data || attrs.image;
            console.log(`- [${doc.id}] ${attrs.name} (${attrs.specialty})`);
            console.log(`  PublishedAt: ${attrs.publishedAt}`);
            console.log(`  Image: ${img ? 'Has Image' : 'NO IMAGE'}`);
        });

    } catch (err) {
        console.error("Error:", err.message);
    }
}

// Check fetch availability
if (typeof fetch === 'undefined') {
    console.log("Native fetch not found, using workaround or failing...");
    // In this environment I should probably rely on the user having node 18+ or just use a simple http request?
    // I know previously I used `require('node-fetch')` and it failed.
    // I will try to use `http` module if I really need to be safe, but local `test_doctor_reg_flow.js` worked with native fetch in late steps?
    // Actually, step 37 showed "Test Failed: fetch failed" - wait, did it?
    // Step 37 output: "Test Failed: fetch failed" -> This usually means network error (connection refused).
    // The user has `npm run dev` running NOW. So it should work.
    // I'll assume native fetch exists (Node 22 is shown in logs).
}

checkDoctors();
