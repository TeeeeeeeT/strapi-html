// ./extensions/custom-menu/strapi-admin.js


module.exports = (plugin) => {
    return {
        blockerComponent: null,
        menuSections: [
            {
                name: 'custom',
                label: 'Custom Menu',
                icon: 'fas fa-plus', // 使用 FontAwesome 图标
                iconColor: '#00b5ad', // 图标颜色
                links: [
                    {
                        to: '/custom-link', // 自定义链接
                        name: 'Custom Link',
                        permissions: ['find', 'create', 'update', 'delete'], // 权限设置
                    },
                ],
            },
        ],
        components: {
            'custom-link': () => import('./admin/src/components/CustomLinkPage'),
        }
    };
};
