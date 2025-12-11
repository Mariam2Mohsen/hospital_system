'use strict';

const fs = require('fs-extra');
const path = require('path');

const departments = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'General Medicine'
];

const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

const images = ['sarahbaker@strapi.io.jpg', 'daviddoe@strapi.io.jpg'];

async function seedDoctors() {
    console.log('🚀 Starting 100 Doctors Seeding...');

    // 1. Get Department IDs
    console.log('🔍 Fetching Departments...');
    const deptMap = {};
    for (const name of departments) {
        const dept = await strapi.query('api::department.department').findOne({ where: { name } });
        if (dept) {
            deptMap[name] = dept.id;
        } else {
            console.warn(`⚠️ Department ${name} not found! Skipping.`);
        }
    }

    // 2. Look up image IDs
    const imageIds = [];
    for (const imgName of images) {
        const nameNoExt = imgName.replace(/\..*$/, '');
        const file = await strapi.query('plugin::upload.file').findOne({
            where: { name: nameNoExt }
        });
        if (file) imageIds.push(file.id);
    }

    if (imageIds.length === 0) {
        console.error("❌ No seed images found in DB. Run seed_hospital.js first!");
        return;
    }

    // 3. Generate 100 Doctors
    console.log('👨‍⚕️ Generating 100 Doctors...');
    const batchSize = 100;

    for (let i = 0; i < batchSize; i++) {
        // Random attributes
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const fullName = `Dr. ${firstName} ${lastName}`;
        const deptName = departments[i % departments.length]; // Even distribution
        const mail = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@hospital.com`;

        // Random image
        const imageId = imageIds[Math.floor(Math.random() * imageIds.length)];

        // Check exist
        const existing = await strapi.query('api::doctor.doctor').findOne({ where: { mail } });
        if (!existing) {
            await strapi.entityService.create('api::doctor.doctor', {
                data: {
                    name: fullName,
                    specialty: deptName,
                    credential: 'MD, Specialist',
                    mail: mail,
                    password: 'Password123!',
                    department: deptMap[deptName],
                    image: imageId,
                    price: 150 + Math.floor(Math.random() * 200), // Random price 150-350
                    publishedAt: Date.now()
                }
            });
            // console.log(`   + Created: ${fullName}`); // Comment out to reduce noise
            if (i % 20 === 0) console.log(`   ... seeded ${i} doctors`);
        }
    }

    console.log('✅ Successfully seeded 100 mock doctors!');
}

async function main() {
    const { createStrapi, compileStrapi } = require('@strapi/strapi');
    try {
        const appContext = await compileStrapi();
        const app = await createStrapi(appContext).load();
        app.log.level = 'error';

        await seedDoctors();

        await app.destroy();
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding Failed:', err);
        process.exit(1);
    }
}

main();
