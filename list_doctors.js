
const BASE_URL = "http://127.0.0.1:1337/api";

async function listDoctors() {
    try {
        console.log("Fetching doctors list...");
        const response = await fetch(`${BASE_URL}/doctors`);

        if (!response.ok) {
            console.error("Failed to fetch doctors:", response.status, response.statusText);
            const error = await response.json();
            console.error(JSON.stringify(error, null, 2));
            return;
        }

        const json = await response.json();
        // Handle Strapi v4/v5 structure
        const data = json.data || [];

        console.log("Doctors found:", data.length);
        data.forEach(doc => {
            const attrs = doc.attributes || doc;
            console.log(`- ID: ${doc.id}, Name: ${attrs.name}`);
        });

    } catch (err) {
        console.error("Error:", err);
    }
}

listDoctors();
