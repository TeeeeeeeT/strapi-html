module.exports = ({env}) => ({
    host: env('HOST', '0.0.0.0'),
    port: env.int('PORT', 1337),
    app: {
        keys: env.array('APP_KEYS'),
    },
    webhooks: {
        populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
    },
    // 👇 添加这部分配置，开启数据传输
    transfer: {
        remote: {
            enabled: true,
        },
    },
});
