// 消息通知组件与工具函数
export const Notification = {
  // 初始化通知容器（页面加载时自动创建）
  init() {
    // 创建全局通知容器（固定在右上角）
    const container = document.createElement('div');
    container.id = 'notification-container';
    container.style.position = 'fixed';
    container.style.top = '20px';
    container.style.right = '20px';
    container.style.zIndex = '9999';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '10px';
    document.body.appendChild(container);
  },

  // 显示通知的核心方法
  show(message, type = 'info', duration = 3000) {
    // 类型样式映射
    const typeStyles = {
      info: {
        bg: '#e6f7ff',
        color: '#1890ff',
        border: '1px solid #91d5ff'
      },
      warning: {
        bg: '#fffbe6',
        color: '#faad14',
        border: '1px solid #ffe58f'
      },
      error: {
        bg: '#fff2f0',
        color: '#f5222d',
        border: '1px solid #ffccc7'
      }
    };
    const styles = typeStyles[type] || typeStyles.info;

    // 创建通知元素
    const notification = document.createElement('div');
    notification.style.padding = '12px 16px';
    notification.style.borderRadius = '4px';
    notification.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
    notification.style.transition = 'all 0.3s ease';
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)'; // 初始从右侧进入
    notification.style.backgroundColor = styles.bg;
    notification.style.color = styles.color;
    notification.style.border = styles.border;
    notification.innerText = message;

    // 添加到容器（插入到最上面，新消息在上）
    const container = document.getElementById('notification-container');
    container.insertBefore(notification, container.firstChild);

    // 触发动画（延迟一帧确保元素已插入DOM）
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    }, 10);

    // 自动消失
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      // 动画结束后移除元素
      setTimeout(() => {
        container.removeChild(notification);
      }, 300);
    }, duration);
  }
};

// 初始化通知容器（页面加载时执行）
Notification.init();