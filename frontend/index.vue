<template>
    <div class="bg-gray-50 min-h-screen">
        <!-- 导航栏 -->
        <header
                id="navbar"
                class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
                :class="{ 'navbar-scrolled': isScrolled }"
        >
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-20">
                    <!-- 品牌名 -->
                    <div class="flex-shrink-0">
                        <a href="#home" class="text-xl md:text-2xl lg:text-3xl font-bold flex items-center gap-2 md:gap-3">
                            <span class="text-red-600">顺佳出海</span>
                            <span class="text-gray-400 text-lg md:text-xl">|</span>
                            <span class="text-emerald-800">Go Global Plus</span>
                        </a>
                    </div>

                    <!-- 桌面端导航 -->
                    <nav class="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="主导航">
                        <a href="#home" class="text-gray-700 hover:text-red-600 font-medium transition-colors text-sm xl:text-base">首页</a>

                        <!-- 出海解决方案下拉 -->
                        <div class="group relative">
                            <button type="button" class="flex items-center gap-1 text-gray-700 hover:text-red-600 font-medium transition-colors py-2 text-sm xl:text-base bg-transparent border-0 cursor-pointer">
                                出海解决方案
                                <i class="fas fa-chevron-down text-xs"></i>
                            </button>
                            <div class="dropdown-menu absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
                                <a href="#solutions/pain-points" class="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors text-sm">出海痛点&解决方案</a>
                                <a href="#solutions/ai-empowerment" class="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors text-sm">AI + 人工</a>
                                <a href="#solutions/aic-go-model" class="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors text-sm">AIC-GO™出海决策模型</a>
                                <a href="#solutions/hands-on-consulting" class="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors text-sm">陪跑服务</a>
                                <a href="#solutions/cooperation-model" class="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors text-sm">合作模式</a>
                            </div>
                        </div>

                        <a href="#success-cases" class="text-gray-700 hover:text-red-600 font-medium transition-colors text-sm xl:text-base">成功案例</a>
                        <a href="#contact" class="text-gray-700 hover:text-red-600 font-medium transition-colors text-sm xl:text-base">合作咨询</a>
                    </nav>

                    <!-- 移动端汉堡菜单 -->
                    <button
                            type="button"
                            class="lg:hidden flex items-center justify-center w-10 h-10 text-gray-700 hover:text-red-600 transition-colors"
                            @click="toggleMobileMenu"
                            aria-label="打开移动菜单"
                    >
                        <i :class="isMobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'" class="text-2xl"></i>
                    </button>
                </div>
            </div>

            <!-- 移动端菜单 -->
            <div v-show="isMobileMenuOpen" class="lg:hidden bg-white border-t border-gray-100 shadow-lg">
                <div class="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
                    <a href="#home" @click="closeMobileMenu" class="block px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg font-medium">首页</a>
                    <a href="#success-cases" @click="closeMobileMenu" class="block px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg font-medium">成功案例</a>
                    <a href="#contact" @click="closeMobileMenu" class="block px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg font-medium">合作咨询</a>
                </div>
            </div>
        </header>

        <!-- 主内容区 -->
        <main>
            <!-- Hero Banner -->
            <section id="home" class="relative w-full min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
                <div class="hero-video-container">
                    <div class="hero-fallback"></div>
                </div>
                <div class="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40 z-0"></div>

                <div class="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
                    <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight drop-shadow-lg">
                        AI驱动的全链路出海咨询与陪跑服务商
                    </h1>
                    <p class="text-lg md:text-xl lg:text-2xl mb-10 text-gray-100 drop-shadow-md font-medium">
                        50+企业的出海增长伙伴 | 从市场调研到落地执行
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a href="#diagnosis-form" class="btn-click bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl px-8 py-4 text-lg transition-all shadow-lg hover:shadow-xl w-full sm:w-auto text-center">
                            获取出海可行性诊断报告
                        </a>
                        <a href="#success-cases" class="btn-click border-2 border-red-600 bg-transparent hover:bg-red-50 text-red-600 font-semibold rounded-xl px-8 py-4 text-lg transition-all shadow-lg hover:shadow-xl w-full sm:w-auto text-center">
                            查看成功案例
                        </a>
                    </div>
                </div>

                <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <i class="fas fa-chevron-down text-white text-2xl opacity-70"></i>
                </div>
            </section>

            <!-- 出海痛点&解决方案 -->
            <section id="pain-points" class="py-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto bg-gradient-to-br from-gray-50 to-blue-50/30">
                <div class="text-center mb-12">
                    <div class="inline-block mb-4">
                        <span class="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">50+ 企业信赖之选</span>
                    </div>
                    <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">出海缺长期落地伙伴？方案只是纸上谈兵？</h2>
                    <p class="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
                        按企业出海阶段精准破局，从 <span class="font-bold text-blue-600">0→1→10→100</span> 全程护航
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
                    <!-- 阶段卡片 -->
                    <article v-for="(stage, index) in stages" :key="index" class="stage-card bg-white rounded-2xl shadow-lg overflow-hidden" :class="stage.borderClass">
                        <div class="p-6 lg:p-8">
                            <div class="flex items-center justify-between mb-6">
                                <div>
                                    <span class="inline-block px-3 py-1.5 rounded-full text-sm font-bold" :class="stage.badgeClass">{{ stage.label }}</span>
                                    <h3 class="text-2xl font-bold text-gray-900 mt-3">{{ stage.title }}</h3>
                                </div>
                                <div class="w-14 h-14 rounded-full flex items-center justify-center" :class="stage.iconBgClass">
                                    <i :class="stage.icon" class="text-2xl" :class="stage.iconColorClass"></i>
                                </div>
                            </div>
                            <p class="text-gray-500 text-sm mb-6 pb-6 border-b border-gray-100">{{ stage.description }}</p>

                            <div class="space-y-4 mb-6">
                                <div v-for="(pain, painIndex) in stage.pains" :key="painIndex" class="pain-point p-2">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-question-circle text-red-500 mt-1"></i>
                                        <div class="flex-1">
                                            <p class="text-gray-800 font-semibold mb-1">{{ pain.title }}</p>
                                            <p class="text-sm flex items-center gap-2" :class="stage.textColorClass">
                                                <i class="fas fa-check-circle"></i><span>{{ pain.solution }}</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="more-indicator">
                                <span class="dot"></span>
                                <span class="dot"></span>
                                <span class="dot"></span>
                            </div>

                            <a href="#solutions/pain-points" class="block w-full mt-4 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg text-center" :class="stage.btnClass">
                                查看更多痛点及解决方案...
                            </a>
                        </div>
                    </article>
                </div>
            </section>

            <!-- 核心业务 -->
            <section id="core-business" class="py-16 px-4 md:px-8 lg:px-16 bg-white">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-12">
                        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            我司核心业务—— 双业务协同,凸显资源优势
                        </h2>
                        <p class="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
                            15年为跨国企业服务,积累30+国家政商资源,现在为中国企业出海所用
                        </p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div class="business-card bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
                            <div class="flex items-center gap-4 mb-6">
                                <div class="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                                    <i class="fas fa-building text-2xl text-white"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-bold text-gray-900">跨国人才 Relocation 服务</h3>
                                    <p class="text-blue-600 font-semibold">世界 500 强 / 外企专属</p>
                                </div>
                            </div>
                            <p class="text-gray-600">为在中国的世界 500 强企业、知名外企中高层提供跨国入职安置、文化适配培训等服务。</p>
                        </div>

                        <div class="business-card bg-gradient-to-br from-emerald-50 to-white p-8 rounded-2xl shadow-lg border border-emerald-100">
                            <div class="flex items-center gap-4 mb-6">
                                <div class="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center">
                                    <i class="fas fa-globe text-2xl text-white"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-bold text-gray-900">AI驱动全链路出海咨询和陪跑服务</h3>
                                    <p class="text-emerald-600 font-semibold">中国企业出海专属</p>
                                </div>
                            </div>
                            <p class="text-gray-600">为准备出海的中小品牌与工厂、已出海但增长瓶颈的企业提供市场调研、合规适配、国际市场营销等全程陪跑服务。</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 核心优势 -->
            <section id="core-advantages" class="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                <div class="text-center mb-16">
                    <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        我们的核心优势 – 为什么选择我们
                    </h2>
                    <p class="text-xl md:text-2xl font-medium text-gray-600">
                        让你的出海少走弯路、降低成本、少踩坑
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <article v-for="(advantage, index) in advantages" :key="index" class="card-hover bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div class="p-4 rounded-t-xl text-white" :class="advantage.bgClass">
                            <div class="flex items-center justify-center mb-4">
                                <i :class="advantage.icon" class="text-4xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-center">{{ advantage.title }}</h3>
                        </div>
                        <div class="p-6">
                            <p class="text-gray-500 font-medium mb-4">{{ advantage.subtitle }}</p>
                            <p class="text-gray-700 text-base mb-4">{{ advantage.description }}</p>
                            <div class="p-3 rounded-lg" :class="advantage.highlightBgClass">
                                <p class="font-semibold text-gray-800 text-sm">
                                    <i class="fas fa-star mr-2" :class="advantage.iconColorClass"></i>
                                    {{ advantage.value }}
                                </p>
                            </div>
                        </div>
                    </article>
                </div>
            </section>

            <!-- 成功案例 -->
            <section id="case-studies" class="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto bg-gray-50">
                <div class="text-center mb-16">
                    <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        成功案例精选 -- 他们已经成功出海，下一个是你吗
                    </h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <article v-for="(caseItem, index) in cases" :key="index" class="card-hover bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ caseItem.title }}</h3>
                            <p class="text-gray-500 mb-3">
                                <i class="fas fa-industry mr-2"></i>{{ caseItem.industry }}
                            </p>
                            <span class="inline-block px-3 py-1 rounded-full text-sm font-medium mb-4" :class="caseItem.tagClass">
                {{ caseItem.stage }}
              </span>
                            <ul class="list-disc pl-5 space-y-2 text-sm text-gray-700 mb-4">
                                <li v-for="(result, rIndex) in caseItem.results" :key="rIndex">{{ result }}</li>
                            </ul>
                            <div class="p-3 rounded-lg" :class="caseItem.strategyBgClass">
                                <p class="text-sm text-gray-700">
                                    <i class="fas fa-lightbulb mr-2" :class="caseItem.strategyIconClass"></i>
                                    <span class="font-semibold">关键策略：</span>{{ caseItem.strategy }}
                                </p>
                            </div>
                        </div>
                    </article>
                </div>
            </section>

            <!-- 出海诊断表单 -->
            <section id="diagnosis-form" class="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                <div class="text-center mb-12">
                    <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        立即预约免费出海可行性诊断
                    </h2>
                    <p class="text-xl md:text-2xl font-medium text-gray-600">
                        已有50+企业通过此评估优化了出海路径
                    </p>
                </div>

                <div class="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-10">
                    <form @submit.prevent="handleSubmit" class="space-y-6">
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">姓名 <span class="text-red-500">*</span></label>
                            <input
                                    v-model="form.name"
                                    type="text"
                                    required
                                    placeholder="请输入您的姓名"
                                    class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-red-600 focus:outline-none transition-colors"
                            >
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">公司 <span class="text-red-500">*</span></label>
                            <input
                                    v-model="form.company"
                                    type="text"
                                    required
                                    placeholder="请输入您的公司名称"
                                    class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-red-600 focus:outline-none transition-colors"
                            >
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">手机 <span class="text-red-500">*</span></label>
                            <input
                                    v-model="form.phone"
                                    type="tel"
                                    required
                                    placeholder="请输入您的手机号码"
                                    class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-red-600 focus:outline-none transition-colors"
                            >
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">所在行业 <span class="text-red-500">*</span></label>
                            <input
                                    v-model="form.industry"
                                    type="text"
                                    required
                                    placeholder="请输入您的行业领域"
                                    class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-red-600 focus:outline-none transition-colors"
                            >
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">出海目标国家 <span class="text-red-500">*</span></label>
                            <input
                                    v-model="form.targetCountry"
                                    type="text"
                                    required
                                    placeholder="请输入目标出海国家/地区"
                                    class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-red-600 focus:outline-none transition-colors"
                            >
                        </div>
                        <div>
                            <label class="block text-gray-700 font-medium mb-2">当前阶段 <span class="text-red-500">*</span></label>
                            <select
                                    v-model="form.stage"
                                    required
                                    class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-red-600 focus:outline-none transition-colors"
                            >
                                <option value="">请选择您的出海阶段</option>
                                <option value="0-1">0-1出海新手</option>
                                <option value="1-10">1-10成长型企业</option>
                                <option value="10-100">10-100行业领袖</option>
                            </select>
                        </div>
                        <p class="text-gray-500 text-sm text-center">
                            <i class="fas fa-lock mr-2"></i>
                            我们将严格保护您的信息，仅用于出海咨询
                        </p>
                        <button
                                type="submit"
                                class="btn-click w-full bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                            立即提交
                        </button>
                    </form>
                </div>
            </section>
        </main>

        <!-- 页脚 -->
        <footer id="contact" class="bg-slate-900 text-white py-12 px-4 md:px-8">
            <div class="max-w-7xl mx-auto">
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div class="col-span-2 lg:col-span-1">
                        <h3 class="text-xl font-bold mb-4">
                            <span class="text-red-500">顺佳出海</span>
                            <span class="text-emerald-400 ml-2 text-lg">Go Global Plus</span>
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed mb-6">
                            AI驱动的全链路出海咨询与陪跑服务商，融合15年跨国人才服务积累的全球30+国政商资源。
                        </p>
                    </div>
                    <div>
                        <h4 class="text-lg font-bold mb-4">快速链接</h4>
                        <ul class="space-y-2 text-gray-400 text-sm">
                            <li><a href="#home" class="hover:text-red-500 transition-colors">首页</a></li>
                            <li><a href="#success-cases" class="hover:text-red-500 transition-colors">成功案例</a></li>
                            <li><a href="#contact" class="hover:text-red-500 transition-colors">合作咨询</a></li>
                        </ul>
                    </div>
                    <div class="col-span-2 lg:col-span-2">
                        <h4 class="text-lg font-bold mb-4">联系方式</h4>
                        <ul class="space-y-3 text-gray-400 text-sm">
                            <li class="flex items-start gap-2">
                                <i class="fas fa-map-marker-alt mt-1 text-red-500 flex-shrink-0"></i>
                                <span>青岛市市南区东海中路2号环海大厦18层</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <i class="fas fa-phone mt-1 text-red-500 flex-shrink-0"></i>
                                <span>186-5322-2466</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <i class="fas fa-envelope mt-1 text-red-500 flex-shrink-0"></i>
                                <span>info@goglobalplus.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="border-t border-gray-700 pt-8 mt-8 text-center text-gray-500 text-sm">
                    <p>© 2026 顺佳出海 Go Global Plus. 保留所有权利。</p>
                </div>
            </div>
        </footer>

        <!-- 返回顶部 -->
        <button
                v-show="showBackToTop"
                class="back-to-top fixed right-6 bottom-20 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-all duration-300 z-30 hover:bg-red-700 hover:-translate-y-1"
                @click="scrollToTop"
        >
            <i class="fas fa-arrow-up"></i>
        </button>

        <!-- 成功提示 -->
        <div v-show="showSuccessToast" class="fixed top-0 left-0 right-0 bg-green-500 text-white text-center py-4 z-60 transition-transform duration-300" :class="showSuccessToast ? 'translate-y-0' : '-translate-y-full'">
            <p class="font-medium">
                <i class="fas fa-check-circle mr-2"></i>
                提交成功！我们将在3个工作日内与您联系
            </p>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, reactive } from 'vue'

// 响应式数据
const isScrolled = ref(false)
const showBackToTop = ref(false)
const isMobileMenuOpen = ref(false)
const showSuccessToast = ref(false)

// 表单数据
const form = reactive({
    name: '',
    company: '',
    phone: '',
    industry: '',
    targetCountry: '',
    stage: ''
})

// 阶段数据
const stages = [
    {
        label: '0 → 1',
        title: '出海新手',
        description: '从未出海 / 刚接触外贸 / 有想法无经验',
        icon: 'fas fa-rocket',
        borderClass: 'border-t-4 border-blue-500 hover:border-blue-600',
        badgeClass: 'bg-blue-100 text-blue-800',
        iconBgClass: 'bg-blue-100',
        iconColorClass: 'text-blue-600',
        textColorClass: 'text-blue-600',
        btnClass: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
        pains: [
            { title: '0经验出海，无清晰路径？', solution: '免费可行性评估 + 3个月落地路径' },
            { title: '市场选择盲目，试错成本高？', solution: 'AI数据驱动市场筛选' },
            { title: '资源有限，缺乏本地人脉？', solution: '对接全球30+国政商资源' }
        ]
    },
    {
        label: '1 → 10',
        title: '成长型企业',
        description: '已有出海经验 / 业务不稳定 / 需要体系化',
        icon: 'fas fa-chart-line',
        borderClass: 'border-t-4 border-emerald-500 hover:border-emerald-600',
        badgeClass: 'bg-emerald-100 text-emerald-800',
        iconBgClass: 'bg-emerald-100',
        iconColorClass: 'text-emerald-600',
        textColorClass: 'text-emerald-600',
        btnClass: 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700',
        pains: [
            { title: '订单不稳定，增长遇瓶颈？', solution: '优化渠道+品牌升级策略' },
            { title: '新市场拓展效率低下？', solution: '分级国别策略+资源聚焦' },
            { title: '合规风险频发，难以应对？', solution: '合规前置审查+长期监测' }
        ]
    },
    {
        label: '10 → 100',
        title: '行业领袖',
        description: '规模出海 / 全球化布局 / 品牌国际化',
        icon: 'fas fa-crown',
        borderClass: 'border-t-4 border-purple-500 hover:border-purple-600',
        badgeClass: 'bg-purple-100 text-purple-800',
        iconBgClass: 'bg-purple-100',
        iconColorClass: 'text-purple-600',
        textColorClass: 'text-purple-600',
        btnClass: 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
        pains: [
            { title: '全球战略分散，资源浪费？', solution: '全球化战略重塑+组织优化' },
            { title: '品牌定位模糊，溢价能力弱？', solution: '高端品牌重塑+价值传递' },
            { title: '渠道质量参差，深度不足？', solution: '伙伴生态构建+赋能体系' }
        ]
    }
]

// 优势数据
const advantages = [
    {
        title: 'AI驱动的出海决策体系',
        subtitle: '不靠拍脑袋，用数据说话',
        description: 'AI辅助分析真实市场数据，提前识别政策、合规与商业风险，由资深顾问输出可执行落地方案',
        value: '客户价值：决策更科学、效率更高，大幅降低"拍脑袋出海"的试错成本',
        icon: 'fas fa-microchip',
        bgClass: 'bg-blue-500',
        highlightBgClass: 'bg-blue-50',
        iconColorClass: 'text-blue-500'
    },
    {
        title: '稀缺的全球多国资源网络',
        subtitle: '直接连接目标市场的核心资源',
        description: '源于Relocation业务积累的全球30+国家人脉、世界500强合作资源、海外合规机构直连',
        value: '客户价值：快速进入目标市场，合规风险显著降低，市场启动周期大幅缩短',
        icon: 'fas fa-globe',
        bgClass: 'bg-emerald-500',
        highlightBgClass: 'bg-emerald-50',
        iconColorClass: 'text-emerald-500'
    },
    {
        title: '落地执行团队全程陪跑',
        subtitle: '不止提供方案，更对结果负责',
        description: '从战略制定到执行落地，长期陪跑服务，确保策略转化为实际业绩',
        value: '客户价值：方案可落地、效果可追溯、问题可及时解决，真正将战略转化为成果',
        icon: 'fas fa-running',
        bgClass: 'bg-purple-500',
        highlightBgClass: 'bg-purple-50',
        iconColorClass: 'text-purple-500'
    },
    {
        title: '中外融合国际化专业团队',
        subtitle: '真正懂中国企业，也真正懂海外市场',
        description: '汇聚出自华为、青建集团等企业的国际化人才，拥有海外常驻与全球市场拓展一线经验',
        value: '客户价值：出海策略更精准，执行效率更高，成功概率更大',
        icon: 'fas fa-user-friends',
        bgClass: 'bg-orange-500',
        highlightBgClass: 'bg-orange-50',
        iconColorClass: 'text-orange-500'
    }
]

// 案例数据
const cases = [
    {
        title: '机械设备生产企业成功开拓中东市场',
        industry: '机械制造行业',
        stage: '0 → 1 市场突破',
        tagClass: 'bg-emerald-50 text-emerald-600',
        results: [
            '首个项目型订单中标，金额约120万美元',
            '进入客户战略供应商短名单',
            '建立标准化的国际市场拓展流程和机制'
        ],
        strategy: '信任背书、全程落地支持、技术认证与合规',
        strategyBgClass: 'bg-emerald-50',
        strategyIconClass: 'text-emerald-500'
    },
    {
        title: '助力包装行业企业海外新品大卖',
        industry: '包装/制造行业',
        stage: '1 → 10 增长突破',
        tagClass: 'bg-purple-50 text-purple-600',
        results: [
            '6个月内实现海外新客户突破',
            '一年内获得4个国家5个新客户，订单共计325万美元',
            '建立带不走、可复制的国际市场拓客和成交体系'
        ],
        strategy: '数字资产重塑、标准化SOP流程、实战陪跑赋能',
        strategyBgClass: 'bg-purple-50',
        strategyIconClass: 'text-purple-500'
    },
    {
        title: '某领先的数字基础设施与网络技术提供商',
        industry: '科技/通信行业',
        stage: '10 → 100 规模化出海',
        tagClass: 'bg-blue-50 text-blue-600',
        results: [
            '海外收入保持持续、高质量增长态势',
            '高附加值业务在重点市场占比逐步提升',
            '海外业务在公司整体营收中的战略地位显著增强'
        ],
        strategy: '分级国别攻坚、品牌定位重塑、高质量渠道生态构建',
        strategyBgClass: 'bg-blue-50',
        strategyIconClass: 'text-blue-500'
    }
]

// 方法
const handleScroll = () => {
    isScrolled.value = window.scrollY > 50
    showBackToTop.value = window.scrollY > 500
}

const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
    isMobileMenuOpen.value = false
}

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleSubmit = () => {
    // 简单验证
    if (!form.name || !form.company || !form.phone) {
        alert('请填写必填项')
        return
    }

    // 手机号验证
    const phoneRegex = /^1[3-9]\d{9}$/
    if (!phoneRegex.test(form.phone)) {
        alert('请输入有效的手机号码')
        return
    }

    console.log('表单提交:', form)

    // 显示成功提示
    showSuccessToast.value = true
    setTimeout(() => {
        showSuccessToast.value = false
    }, 3000)

    // 重置表单
    Object.assign(form, {
        name: '',
        company: '',
        phone: '',
        industry: '',
        targetCountry: '',
        stage: ''
    })
}

// 生命周期
onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>

<style>
/* 全局样式 */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Inter, "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 导航栏样式 */
#navbar {
    background-color: transparent;
}

.navbar-scrolled {
    background-color: rgba(255, 255, 255, 0.95) !important;
    backdrop-filter: blur(10px);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
}

/* 下拉菜单 */
.dropdown-menu {
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
}

.group:hover .dropdown-menu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

/* Hero Banner */
.hero-video-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    z-index: -1;
}

.hero-fallback {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #0ea5e9 100%);
    background-size: cover;
    z-index: -2;
}

/* 动画 */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in-up {
    animation: fadeInUp 0.6s ease-out backwards;
}

.stage-card {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    animation: fadeInUp 0.6s ease-out backwards;
}

.stage-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.pain-point {
    transition: all 0.2s ease;
    border-radius: 8px;
}

.pain-point:hover {
    background-color: rgba(0, 0, 0, 0.02);
}

.card-hover {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.business-card {
    transition: all 0.3s ease;
}

.business-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
}

.btn-click:active {
    transform: scale(0.98);
}

/* 省略号指示器 */
.more-indicator {
    position: relative;
    text-align: center;
    color: #9ca3af;
    font-size: 0.875rem;
    margin: 12px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
}

.more-indicator::before,
.more-indicator::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, transparent, #e5e7eb, transparent);
}

.dot {
    width: 4px;
    height: 4px;
    background: #d1d5db;
    border-radius: 50%;
    display: inline-block;
    animation: dotPulse 1.5s ease-in-out infinite;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes dotPulse {
    0%, 100% { opacity: 0.3; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.2); }
}

/* 自定义滚动条 */
::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #3b82f6, #10b981);
    border-radius: 3px;
}
</style>
