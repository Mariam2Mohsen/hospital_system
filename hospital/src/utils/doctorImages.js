
const doctorImages = [
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1612916628679-663c0aef4848?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1592947291399-6b01e38942b0?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1651008325506-71d380891319?auto=format&fit=crop&w=400&h=400&q=80"
];

/**
 * Returns a doctor's image URL. 
 * Prioritizes the uploaded image from Strapi.
 * Falls back to a deterministic random image from the list based on Doctor ID.
 * @param {Object} doctor - The doctor object (can be flat or have attributes)
 * @returns {string} - The full image URL
 */
export const getDoctorImageUrl = (doctor) => {
    if (!doctor) return "https://placehold.co/400x400/e0e7ff/6366f1?text=Dr";

    const attrs = doctor.attributes || doctor;

    // Check for Strapi image
    // Structure could be:
    // 1. image.data.attributes.url (Standard v4 population)
    // 2. image.data.url (Rare/Plugin dependent)
    // 3. image.url (Flat structure or Client v5 simplified)

    let imgData = attrs.image?.data || attrs.image;

    if (imgData) {
        // If it's an array (rare for single relation but possible), take first
        if (Array.isArray(imgData)) {
            imgData = imgData[0];
        }

        const url = imgData?.attributes?.url || imgData?.url;
        if (url) {
            return `http://127.0.0.1:1337${url}`;
        }
    }

    // Fallback to random consistent image based on ID
    // We sum the char codes of the ID if it's a string, or just use it if number
    let idVal = 0;
    const id = doctor.id || attrs.id;

    if (typeof id === 'number') {
        idVal = id;
    } else if (typeof id === 'string') {
        for (let i = 0; i < id.length; i++) {
            idVal += id.charCodeAt(i);
        }
    } else {
        // Random fallback if no ID
        idVal = Math.floor(Math.random() * 100);
    }

    const index = idVal % doctorImages.length;
    return doctorImages[index];
};
