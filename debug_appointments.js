
const BASE_URL = "http://127.0.0.1:1337/api";

async function debugAppointments() {
    try {
        const response = await fetch(`${BASE_URL}/appointments?populate=doctors&pagination[limit]=5&sort=createdAt:desc`);
        const json = await response.json();
        const appointments = json.data;

        console.log(`Checking last 5 appointments...`);

        appointments.forEach((appt) => {
            const attrs = appt.attributes || appt;
            console.log(`ID: ${appt.id}, Doctor Relation:`, JSON.stringify(attrs.doctors, null, 0));
        });

    } catch (err) {
        console.error("Error:", err);
    }
}

debugAppointments();
