// 创建横幅元素
const banner = document.createElement('div');
banner.style.cssText = "position: fixed; top: 0; left: 0; width: 100%; background: #ff4757; color: white; text-align: center; padding: 8px 0; font-size: 14px; z-index: 99999; font-weight: bold;";

// 定义计算逻辑
function updateCountdown() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  
  // 从storage获取下班时间设置，默认18:00
  chrome.storage.sync.get(['offWorkHour', 'offWorkMinute'], (result) => {
    const offWorkHour = result.offWorkHour || 18;
    const offWorkMinute = result.offWorkMinute || 0;
    
    // 计算剩余时间（小时数）
    const nowTotalMinutes = hours * 60 + minutes;
    const offWorkTotalMinutes = offWorkHour * 60 + offWorkMinute;
    
    let timeLeft = (offWorkTotalMinutes - nowTotalMinutes) / 60;
    
    if (timeLeft <= 0) {
      banner.textContent = "🎉 赶紧下班！";
      return;
    }
    
    // 转换为小时数（带小数）
    banner.textContent = `🐟 距离快乐下班还有: ${timeLeft.toFixed(2)} 小时`;
  });
}

// 插入页面并启动定时器
document.body.prepend(banner);
setInterval(updateCountdown, 1000); // 每秒更新一次
updateCountdown();