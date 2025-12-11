'use strict';

const fs = require('fs-extra');
const path = require('path');
const mime = require('mime-types');

// --- Data Definitions ---

const departments = [
    { name: 'Cardiology', description: 'Complete heart care services.' },
    { name: 'Neurology', description: 'Advanced brain and nervous system care.' },
    { name: 'Orthopedics', description: 'Bone and joint specialists.' },
    { name: 'Pediatrics', description: 'Care for infants, children, and adolescents.' },
    { name: 'General Medicine', description: 'Primary health care and checkups.' },
];

const doctors = [
    {
        name: 'Dr. Sarah Heart',
        specialty: 'Cardiology',
        credential: 'MD, PhD',
        mail: 'sarah.heart@hospital.com',
        password: 'Password123!',
        department: 'Cardiology',
        image: 'sarahbaker@strapi.io.jpg' // Reusing existing
    },
    {
        name: 'Dr. David Brain',
        specialty: 'Neurology',
        credential: 'MD, Neurology Board',
        mail: 'david.brain@hospital.com',
        password: 'Password123!',
        department: 'Neurology',
        image: 'daviddoe@strapi.io.jpg' // Reusing existing
    },
    {
        name: 'Dr. James Bone',
        specialty: 'Orthopedics',
        credential: 'MBBS, Ortho',
        mail: 'james.bone@hospital.com',
        password: 'Password123!',
        department: 'Orthopedics',
        image: 'daviddoe@strapi.io.jpg'
    },
    {
        name: 'Dr. Emily Child',
        specialty: 'Pediatrics',
        credential: 'MD, Pediatrics',
        mail: 'emily.child@hospital.com',
        password: 'Password123!',
        department: 'Pediatrics',
        image: 'sarahbaker@strapi.io.jpg'
    },
    {
        name: 'Dr. John General',
        specialty: 'General Medicine',
        credential: 'MD',
        mail: 'john.general@hospital.com',
        password: 'Password123!',
        department: 'General Medicine',
        image: 'daviddoe@strapi.io.jpg'
    }
];

// --- Helper Functions (Adapted from seed.js) ---

function getFileSizeInBytes(filePath) {
    const stats = fs.statSync(filePath);
    return stats['size'];
}

function getFileData(fileName) {
    const filePath = path.join('data', 'uploads', fileName);
    const size = getFileSizeInBytes(filePath);
    const ext = fileName.split('.').pop();
    const mimeType = mime.lookup(ext || '') || '';

    return {
        filepath: filePath,
        originalFileName: fileName,
        size,
        mimetype: mimeType,
    };
}

async function uploadFile(file, name) {
    return strapi
        .plugin('upload')
        .service('upload')
        .upload({
            files: file,
            data: {
                fileInfo: {
                    alternativeText: `Image for ${name}`,
                    caption: name,
                    name,
                },
            },
        });
}

async function checkFileExistsBeforeUpload(fileName) {
    // Check if the file already exists in Strapi media library
    const fileWhereName = await strapi.query('plugin::upload.file').findOne({
        where: {
            name: fileName.replace(/\..*$/, ''),
        },
    });

    if (fileWhereName) {
        return fileWhereName; // Return existing ID/Object
    } else {
        // File doesn't exist, upload it from data/uploads
        const fileData = getFileData(fileName);
        const fileNameNoExtension = fileName.split('.').shift();
        const [file] = await uploadFile(fileData, fileNameNoExtension);
        return file;
    }
}

async function setPublicPermissions(newPermissions) {
    const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
        where: { type: 'public' },
    });

    const allPermissionsToCreate = [];
    Object.keys(newPermissions).map((controller) => {
        const actions = newPermissions[controller];
        const permissionsToCreate = actions.map((action) => {
            return strapi.query('plugin::users-permissions.permission').create({
                data: {
                    action: `api::${controller}.${controller}.${action}`,
                    role: publicRole.id,
                },
            });
        });
        allPermissionsToCreate.push(...permissionsToCreate);
    });
    await Promise.all(allPermissionsToCreate);
}

// --- Main Seed Logic ---

async function seedHospital() {
    console.log('🏥 Starting Hospital Data Seeding...');

    // 1. Set Permissions
    console.log('🔓 Setting Public Permissions...');
    await setPublicPermissions({
        department: ['find', 'findOne'],
        doctor: ['find', 'findOne'],
        patient: ['create', 'find', 'findOne'], // Allow potential registration
        appointment: ['create', 'find'],
    });

    // 2. Create Departments
    console.log('🏢 Seeding Departments...');
    const deptMap = {}; // name -> id mapping

    for (const dept of departments) {
        const existing = await strapi.query('api::department.department').findOne({
            where: { name: dept.name }
        });

        if (!existing) {
            const created = await strapi.entityService.create('api::department.department', {
                data: { ...dept, publishedAt: Date.now() } // Publish immediately
            });
            deptMap[dept.name] = created.id;
            console.log(`   + Created: ${dept.name}`);
        } else {
            deptMap[dept.name] = existing.id;
            console.log(`   = Exists: ${dept.name}`);
        }
    }

    // 3. Create Doctors
    console.log('👨‍⚕️ Seeding Doctors...');
    for (const doc of doctors) {
        const existing = await strapi.query('api::doctor.doctor').findOne({
            where: { mail: doc.mail }
        });

        if (!existing) {
            // Prepare image
            const imageFile = await checkFileExistsBeforeUpload(doc.image);

            // Prepare payload
            const payload = {
                name: doc.name,
                specialty: doc.specialty,
                credential: doc.credential,
                mail: doc.mail,
                password: doc.password, // In real app, hash this? But Strapi might handle or just string for now
                image: imageFile.id,
                department: deptMap[doc.department],
                publishedAt: Date.now()
            };

            await strapi.entityService.create('api::doctor.doctor', {
                data: payload
            });
            console.log(`   + Created: ${doc.name}`);
        } else {
            console.log(`   = Exists: ${doc.name}`);
        }
    }

    console.log('✅ Seeding Complete!');
}

async function main() {
    const { createStrapi, compileStrapi } = require('@strapi/strapi');

    // Initialize Strapi instance
    try {
        const appContext = await compileStrapi();
        const app = await createStrapi(appContext).load();

        app.log.level = 'error'; // Reduce noise

        await seedHospital();

        await app.destroy();
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding Failed:', err);
        process.exit(1);
    }
}

main();
