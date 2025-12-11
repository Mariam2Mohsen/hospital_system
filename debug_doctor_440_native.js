
async function checkDoctor() {
    try {
        console.log("Checking Doctor ID 440...");
        const res = await fetch('http://127.0.0.1:1337/api/doctors/440');
        console.log("Public Access Status:", res.status);

        if (res.ok) {
            const json = await res.json();
            console.log("Data:", JSON.stringify(json, null, 2));
        } else {
            console.log("Public Access Failed. Body:");
            const text = await res.text();
            console.log(text);
        }
    } catch (err) {
        console.error("Error:", err);
    }
}

checkDoctor();
