// 全局限制

module.exports = ({}) => ({
    i18n: true,
    upload: {
        config: {
            sizeLimit:  20 * 1024 * 1024, // 20MB（单位：字节）
        }
    }
});
