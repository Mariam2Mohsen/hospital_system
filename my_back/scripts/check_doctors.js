
async function main() {
    const { createStrapi, compileStrapi } = require('@strapi/strapi');
    try {
        const appContext = await compileStrapi();
        const app = await createStrapi(appContext).load();

        const targetEmail = 'alexander.smith0@hospital.com';
        const docs = await strapi.entityService.findMany('api::doctor.doctor', {
            filters: { mail: targetEmail }
        });

        console.log(`\n\nSEARCH_RESULT: Found ${docs.length} doctors with email ${targetEmail}\n`);
        if (docs.length > 0) {
            console.log('First Match:', JSON.stringify(docs[0], null, 2));
        }

        await app.destroy();
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
main();
