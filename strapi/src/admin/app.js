
import { ListPlus } from '@strapi/icons';

export default {
    config: {
        locales: ['zh-Hans'],
        tutorials: false,
        notifications: { releases: false },
    },
    register(app) {
        // 下面是一个简化的内部页面注册示例（高级用法）
        app.addMenuLink({
            to: '/plugins/content-type-builder/content-types/api::index.index',
            position: 0,
            icon: ListPlus,
            intlLabel: {
                id: 'app.menu.my-logs',
                defaultMessage: '我的日志',
            },
            // Component: () => import('./extensions/pages/MyLogs'),  // 你需要自己编写这个页面组件
        });
        console.log('app',app);
    },
    bootstrap(app) {
        // 注入自定义样式
        /*  const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = customStyles;
          document.head.appendChild(link);*/
    },
};
