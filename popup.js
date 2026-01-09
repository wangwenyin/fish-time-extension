// 生成时间选择器选项
function generateTimeOptions() {
    const hourSelect = document.getElementById('hour');
    const minuteSelect = document.getElementById('minute');

    // 生成小时选项（0-23）
    for (let i = 0; i < 24; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i.toString().padStart(2, '0');
        hourSelect.appendChild(option);
    }

    // 生成分钟选项（0-59，间隔5分钟）
    for (let i = 0; i < 60; i += 5) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i.toString().padStart(2, '0');
        minuteSelect.appendChild(option);
    }
}

// 渲染网站列表
function renderWebsiteList(websites) {
    const websiteList = document.getElementById('website-list');
    websiteList.innerHTML = '';

    websites.forEach((website, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'website-item';
        
        const input = document.createElement('input');
        input.type = 'text';
        input.value = website;
        input.placeholder = '输入网站或关键词';
        
        const button = document.createElement('button');
        button.textContent = '删除';
        button.addEventListener('click', () => removeWebsite(index));
        
        itemDiv.appendChild(input);
        itemDiv.appendChild(button);
        websiteList.appendChild(itemDiv);
    });
}

// 添加网站
function addWebsite() {
    const websiteList = document.getElementById('website-list');
    const itemDiv = document.createElement('div');
    itemDiv.className = 'website-item';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = '输入网站或关键词';
    
    const button = document.createElement('button');
    button.textContent = '删除';
    button.addEventListener('click', () => {
        itemDiv.remove();
    });
    
    itemDiv.appendChild(input);
    itemDiv.appendChild(button);
    websiteList.appendChild(itemDiv);
}

// 删除网站
function removeWebsite(index) {
    const websiteList = document.getElementById('website-list');
    const items = websiteList.querySelectorAll('.website-item');
    if (items[index]) {
        items[index].remove();
    }
}

// 保存设置
function saveSettings() {
    const hour = document.getElementById('hour').value;
    const minute = document.getElementById('minute').value;
    
    // 获取所有网站输入
    const websiteInputs = document.querySelectorAll('.website-item input');
    const websites = Array.from(websiteInputs)
        .map(input => input.value.trim())
        .filter(value => value !== '');
    
    // 保存到chrome.storage
    chrome.storage.sync.set({
        offWorkHour: parseInt(hour),
        offWorkMinute: parseInt(minute),
        monitoredWebsites: websites
    }, () => {
        // 显示保存成功提示
        const status = document.getElementById('status');
        status.textContent = '设置保存成功！';
        setTimeout(() => {
            status.textContent = '';
        }, 2000);
    });
}

// 加载设置
function loadSettings() {
    chrome.storage.sync.get(['offWorkHour', 'offWorkMinute', 'monitoredWebsites'], (result) => {
        // 设置默认值（18:00）
        const defaultHour = 18;
        const defaultMinute = 0;
        const defaultWebsites = ['taobao.com', 'tmall.com', 'jd.com', 'douyin.com', 'bilibili.com'];
        
        // 设置时间选择器
        document.getElementById('hour').value = result.offWorkHour || defaultHour;
        document.getElementById('minute').value = result.offWorkMinute || defaultMinute;
        
        // 渲染网站列表
        renderWebsiteList(result.monitoredWebsites || defaultWebsites);
    });
}

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    generateTimeOptions();
    loadSettings();
    
    // 添加事件监听器
    document.getElementById('add-website').addEventListener('click', addWebsite);
    document.getElementById('save-btn').addEventListener('click', saveSettings);
});

// 导出函数供HTML使用
window.addWebsite = addWebsite;
window.removeWebsite = removeWebsite;