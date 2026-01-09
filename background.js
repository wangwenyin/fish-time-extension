// 老板键功能：监听webRequest事件，拦截监控网站

// 全局变量存储监控网站列表
let monitoredWebsites = [];

// 从storage加载监控网站列表
function loadMonitoredWebsites() {
    chrome.storage.sync.get(['monitoredWebsites'], (result) => {
        monitoredWebsites = result.monitoredWebsites || [];
    });
}

// 检查URL是否匹配监控列表
function isMonitoredWebsite(url) {
    if (!url || monitoredWebsites.length === 0) {
        return false;
    }
    
    // 将URL转换为小写进行匹配
    const lowercaseUrl = url.toLowerCase();
    
    // 检查是否匹配任何监控网站或关键词
    return monitoredWebsites.some(website => {
        if (!website) return false;
        const lowercaseWebsite = website.toLowerCase();
        return lowercaseUrl.includes(lowercaseWebsite);
    });
}

// 初始化时加载监控网站列表
loadMonitoredWebsites();

// 监听storage变化，实时更新监控列表
chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.monitoredWebsites) {
        monitoredWebsites = changes.monitoredWebsites.newValue || [];
    }
});

// 处理webRequest事件
chrome.webRequest.onBeforeRequest.addListener(
    (details) => {
        // 检查是否需要拦截
        if (isMonitoredWebsite(details.url)) {
            // 重定向到百度首页
            return {
                redirectUrl: 'https://www.baidu.com'
            };
        }
        
        return { cancel: false };
    },
    {
        urls: ['<all_urls>'],
        types: ['main_frame'] // 只监控主框架请求
    },
    ['blocking']
);
