// Script to configure Strapi permissions via admin API
// Run this after starting Strapi backend

const axios = require('axios');

const STRAPI_URL = 'http://127.0.0.1:1337';

// You'll need to get this from logging into Strapi admin panel
// Go to Settings > API Tokens > Create new API Token
// Or login and check the network tab for the JWT token
const ADMIN_JWT = process.env.STRAPI_ADMIN_JWT || '';

if (!ADMIN_JWT) {
    console.log('⚠️  STRAPI_ADMIN_JWT environment variable not set');
    console.log('');
    console.log('To use this script:');
    console.log('1. Start Strapi backend: cd my_back && npm run develop');
    console.log('2. Login to admin panel: http://127.0.0.1:1337/admin');
    console.log('3. Open browser DevTools > Network tab');
    console.log('4. Make any request and copy the Authorization header JWT');
    console.log('5. Run: STRAPI_ADMIN_JWT="your-jwt-here" node setup-permissions.js');
    console.log('');
    console.log('OR manually configure permissions in Strapi Admin Panel:');
    console.log('Settings > Roles > Public & Authenticated');
    console.log('');
    process.exit(1);
}

const api = axios.create({
    baseURL: `${STRAPI_URL}/api`,
    headers: {
        'Authorization': `Bearer ${ADMIN_JWT}`,
        'Content-Type': 'application/json',
    },
});

async function setupPermissions() {
    console.log('🔧 Setting up Strapi permissions...\n');

    try {
        // Get roles
        const rolesResponse = await api.get('/users-permissions/roles');
        const roles = rolesResponse.data.roles;

        const publicRole = roles.find(r => r.type === 'public');
        const authenticatedRole = roles.find(r => r.type === 'authenticated');

        console.log(`✅ Found Public role (ID: ${publicRole.id})`);
        console.log(`✅ Found Authenticated role (ID: ${authenticatedRole.id})\n`);

        // Configure Public permissions
        console.log('📝 Configuring Public role permissions...');
        const publicPermissions = {
            permissions: {
                'users-permissions': {
                    controllers: {
                        auth: {
                            callback: { enabled: true },
                            connect: { enabled: true },
                            emailConfirmation: { enabled: true },
                            forgotPassword: { enabled: true },
                            register: { enabled: true },
                            resetPassword: { enabled: true },
                            sendEmailConfirmation: { enabled: true },
                        },
                    },
                },
                api: {
                    doctor: {
                        controllers: {
                            doctor: {
                                find: { enabled: true },
                                findOne: { enabled: true },
                            },
                        },
                    },
                    department: {
                        controllers: {
                            department: {
                                find: { enabled: true },
                                findOne: { enabled: true },
                            },
                        },
                    },
                },
            },
        };

        await api.put(`/users-permissions/roles/${publicRole.id}`, publicPermissions);
        console.log('✅ Public role configured\n');

        // Configure Authenticated permissions
        console.log('📝 Configuring Authenticated role permissions...');
        const authenticatedPermissions = {
            permissions: {
                'users-permissions': {
                    controllers: {
                        auth: {
                            callback: { enabled: true },
                            connect: { enabled: true },
                            emailConfirmation: { enabled: true },
                            forgotPassword: { enabled: true },
                            register: { enabled: true },
                            resetPassword: { enabled: true },
                            sendEmailConfirmation: { enabled: true },
                        },
                        user: {
                            find: { enabled: true },
                            findOne: { enabled: true },
                            me: { enabled: true },
                            update: { enabled: true },
                        },
                    },
                },
                api: {
                    doctor: {
                        controllers: {
                            doctor: {
                                find: { enabled: true },
                                findOne: { enabled: true },
                                create: { enabled: true },
                                update: { enabled: true },
                            },
                        },
                    },
                    department: {
                        controllers: {
                            department: {
                                find: { enabled: true },
                                findOne: { enabled: true },
                            },
                        },
                    },
                    patient: {
                        controllers: {
                            patient: {
                                find: { enabled: true },
                                findOne: { enabled: true },
                                create: { enabled: true },
                                update: { enabled: true },
                            },
                        },
                    },
                    appointment: {
                        controllers: {
                            appointment: {
                                find: { enabled: true },
                                findOne: { enabled: true },
                                create: { enabled: true },
                                update: { enabled: true },
                                delete: { enabled: true },
                            },
                        },
                    },
                },
            },
        };

        await api.put(`/users-permissions/roles/${authenticatedRole.id}`, authenticatedPermissions);
        console.log('✅ Authenticated role configured\n');

        console.log('🎉 Permissions setup complete!');
        console.log('\nYou can now:');
        console.log('- Register new users (patients and doctors)');
        console.log('- Login with registered accounts');
        console.log('- Access protected routes\n');

    } catch (error) {
        console.error('❌ Error setting up permissions:', error.response?.data || error.message);
        console.log('\n⚠️  Manual configuration required in Strapi Admin Panel');
        console.log('Go to: Settings > Roles > Public / Authenticated');
    }
}

setupPermissions();
