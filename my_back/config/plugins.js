module.exports = () => ({
    'users-permissions': {
        config: {
            register: {
                allowedFields: ['username', 'email', 'password'],
            },
        },
    },
});
