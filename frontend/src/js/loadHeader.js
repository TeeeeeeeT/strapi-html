function fetchProtectedApi(token) {
    // 使用获取到的令牌来请求受保护的API
    fetch(`${GLOBAL_CONFIG.apiUrl}/api/index?populate[advantageList][populate]=*&populate[businessFirst][populate]=*&populate[businessSecond][populate]=*&populate[Banner][populate]=*&populate[success_cases]=*&populate[footerContact][populate]=*&populate[logoList][populate]=*&populate[memberList][populate]=*&populate[solutionList][populate]=*`, {
        headers: {
            'Authorization': `bearer ${token}`
        }
    })
        .then(response => response.json())
        .then(data => {
            displayFooter(data.data);
        })
        .catch(error => {
            console.error('请求失败:', error);
        });
}

function displayFooter(resData) {
    document.getElementById('home-footer-location').innerText = resData.footerContact?.location ?? '';
    document.getElementById('home-footer-phone').innerText = resData.footerContact?.phoneNumber ?? '';
    document.getElementById('home-footer-email').innerText = resData.footerContact?.email ?? '';
    document.getElementById('home-footer-wxCode').src = GLOBAL_CONFIG.apiUrl + resData.footerContact?.wxCode?.url ?? '';
    // document.getElementById('home-footer-redBookCode').src = GLOBAL_CONFIG.apiUrl + resData.footerContact?.redBookCode?.url ?? '';
    // console.log('home-footer-redBookCode', resData.footerContact?.redBookCode?.url);
}

function initFooter() {
    fetch(`${GLOBAL_CONFIG.apiUrl}/api/auth/local`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            identifier: '2497894009@qq.com', // 替换为你的用户名或邮箱
            password: '169975Aa'             // 替换为你的密码
        })
    })
        .then(response => response.json())
        .then(data => {
            const token = data.jwt; // 获取JWT令牌
            // 使用这个令牌来请求受保护的API
            setGlobalToken(token)
            fetchProtectedApi(token);
        })
        .catch(error => {
            console.error('获取令牌失败:', error);
        });
}

// 公共组件加载器
function loadComponent(containerId, componentPath) {
    fetch(componentPath)
        .then(response => {
            if (!response.ok) throw new Error(`组件加载失败: ${componentPath}`);
            return response.text();
        })
        .then(html => {
            document.getElementById(containerId).innerHTML = html;
            // 组件加载完成后初始化事件
            if (containerId === 'header-container') initHeaderEvents();
        })
        .catch(error => console.error(error));
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// 初始化 Header 交互事件
function initHeaderEvents() {
    // 1. 移动端汉堡菜单切换
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const isHidden = mobileMenu.classList.contains('hidden');
            const icon = this.querySelector('i');

            mobileMenu.classList.toggle('hidden');
            this.setAttribute('aria-expanded', !isHidden);
            icon.classList.toggle('fa-bars', isHidden);
            icon.classList.toggle('fa-times', !isHidden);
        });
    }

    // 2. 移动端下拉菜单展开/收起
    document.querySelectorAll('.mobile-dropdown-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const content = this.nextElementSibling;
            const icon = this.querySelector('i');
            content.classList.toggle('hidden');
            icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
        });
    });

    // 3. 导航栏滚动效果
    window.addEventListener('scroll', debounce(function () {
        const navbar = document.getElementById('navbar');
        const backToTop = document.querySelector('.back-to-top');

        // 导航栏背景效果
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        // 返回顶部按钮显示
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }, 100));

    setActiveNavItem();
}

// 页面加载完成后注入 Header,Footer
document.addEventListener('DOMContentLoaded', function () {
    loadComponent('header-container', '../components/header.html');
    loadComponent('footer-container', '../components/footer.html');
    initFooter();
});

/**
 * 设置当前页面导航高亮
 */
function setActiveNavItem() {
    // 获取当前页面的完整路径和文件名
    const currentPath = window.location.pathname;
    const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    // 如果路径以 '/' 结尾（如根目录），默认匹配 homepage.html
    const targetFile = (currentFile === '' || currentPath === '/' || currentPath === '/index.html')
        ? 'homepage.html'
        : currentFile;

    // 获取所有导航链接（排除锚点 # 开头的链接）
    const allLinks = document.querySelectorAll('#navbar a, .dropdown-menu a, #mobile-menu a');

    let matched = false;

    allLinks.forEach(link => {
        const href = link.getAttribute('href');
        // 只处理非空、非锚点、且不是 javascript: 的链接
        if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;

        // 提取链接中的文件名（可能包含相对路径）
        const linkFile = href.substring(href.lastIndexOf('/') + 1);

        // 匹配逻辑：当前文件名 === 链接文件名
        if (linkFile === targetFile) {
            // 添加高亮类（你可以根据实际样式调整）
            link.classList.add('text-red-600', 'font-semibold');
            // 可选：如果链接在下拉菜单中，同时高亮父级菜单按钮（提升体验）
            // const parentDropdownBtn = link.closest('.dropdown-menu')?.previousElementSibling;
            // if (parentDropdownBtn && parentDropdownBtn.classList.contains('group')) {
            //     parentDropdownBtn.classList.add('text-red-600');
            // }
            const parentButton = link.closest('.group')?.querySelector('button');
            if (parentButton && linkFile === targetFile) {
                parentButton.classList.add('text-red-600');
            }
            matched = true;
        }
    });

    // 如果未匹配到（例如自定义路由），可以尝试根据路径包含关键字匹配（备选）
    if (!matched) {
        allLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
            // 简单包含匹配（例如 /news-insights/ 匹配新闻页）
            if (currentPath.includes(href.replace(/^\.\.\/pages\//, ''))) {
                link.classList.add('text-red-600', 'font-semibold');
            }
        });
    }
}
