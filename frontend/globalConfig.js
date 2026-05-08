window.GLOBAL_CONFIG = {
    apiUrl: 'http://localhost:1337', // 替换为您的API基础URL
    // apiUrl: 'http://8.134.23.35:1337',
};

// 设置全局token
function setGlobalToken(token) {
    window.GLOBAL_TOKEN = token;
}

// 获取全局token
function getGlobalToken() {
    return '598400e079673248a04d82c1966b39b34050348d4111e3bbe7b232288aef165cdde23f64ebe68744b0b883eb1be13f5ba227660aff2f2d53453730ea937e73eafc3c1bfe85348dc74a2aa5a83d433d4532727afdac63333e5f14a27fc114230130881bdfce2ac1d7627b39266f07c71ac8f66edd0094878100735bdc552b2ebb'
    // return window.GLOBAL_TOKEN;
}
